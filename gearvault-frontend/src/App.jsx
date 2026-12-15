import { useEffect, useState } from 'react';
import AuthForm from './components/AuthForm';
import GearForm from './components/GearForm';
import GearList from './components/GearList';
import GearSummary from './components/GearSummary';
import Header from './components/Header';

const API_URL = 'http://localhost:3000/gear';

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('gearvault_token') || '');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('gearvault_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [gears, setGears] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogout = () => {
    localStorage.removeItem('gearvault_token');
    localStorage.removeItem('gearvault_user');
    setToken('');
    setUser(null);
    setGears([]);
    setError('');
  };

  const fetchGears = async (activeToken = token) => {
    if (!activeToken) return;
    try {
      setLoading(true);
      setError('');
      const res = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${activeToken}`,
        },
      });
      if (res.status === 401) {
        handleLogout();
        throw new Error('Sesi berakhir atau tidak valid. Silakan login kembali.');
      }
      if (!res.ok) throw new Error('Gagal mengambil data dari server NestJS.');
      const data = await res.json();
      setGears(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchGears(token);
    }
  }, [token]);

  const handleAuthSuccess = (newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
  };

  const handleAddGear = async (newGear) => {
    try {
      setError('');
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newGear),
      });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        const msg = Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message;
        throw new Error(msg || 'Gagal menambah gear.');
      }
      fetchGears();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteGear = async (id) => {
    try {
      setError('');
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      if (!res.ok) throw new Error('Gagal menghapus gear.');
      fetchGears();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleCondition = async (gear) => {
    const nextCondition = gear.condition === 'Mint' ? 'Good' : 'Mint';
    try {
      setError('');
      const res = await fetch(`${API_URL}/${gear.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ condition: nextCondition }),
      });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      if (!res.ok) throw new Error('Gagal mengubah kondisi.');
      fetchGears();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-100 text-zinc-900">
      <Header subtitle="Kurasi Koleksi Tech Gear — Terhubung ke NestJS API + JWT Auth" />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {!token ? (
          <AuthForm onAuthSuccess={handleAuthSuccess} />
        ) : (
          <>
            <div className="flex items-center justify-between bg-white border border-zinc-200 rounded-2xl px-4 py-3 shadow-sm">
              <div className="text-sm text-zinc-700">
                Login sebagai <span className="font-semibold text-zinc-900">{user?.name || user?.email}</span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="px-3.5 py-1.5 rounded-xl bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-800 transition"
              >
                Logout
              </button>
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
                {error}
              </div>
            )}

            <GearSummary gears={gears} />
            <GearForm onAddGear={handleAddGear} />

            {loading ? (
              <p className="text-center text-sm text-zinc-500 py-8">
                Memuat data dari backend...
              </p>
            ) : (
              <GearList
                gears={gears}
                onDeleteGear={handleDeleteGear}
                onToggleStatus={handleToggleCondition}
              />
            )}
          </>
        )}
      </main>

      <footer className="bg-white border-t border-zinc-200 py-4 text-center text-xs text-zinc-500">
        &copy; 2026 GearVault &mdash; React + NestJS + JWT Security
      </footer>
    </div>
  );
}
