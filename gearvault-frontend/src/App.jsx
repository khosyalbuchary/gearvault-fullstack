import { useEffect, useState } from 'react';
import Header from './components/Header';
import GearSummary from './components/GearSummary';
import AiDraftBox from './components/AiDraftBox';
import GearForm from './components/GearForm';
import GearList from './components/GearList';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const API_BASE = `${API_URL}/gear`;


export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('gv_token') || '');
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('gv_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // State Auth (Login / Register)
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // State GearVault & AI Draft
  const [gears, setGears] = useState([]);
  const [loadingGears, setLoadingGears] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [aiDraft, setAiDraft] = useState(null);

  const fetchGears = async (activeToken = token) => {
    if (!activeToken) return;
    setLoadingGears(true);
    setErrorMsg('');
    try {
      const res = await fetch(`${API_BASE}/gear`, {
        headers: {
          Authorization: `Bearer ${activeToken}`,
        },
      });

      if (res.status === 401) {
        handleLogout();
        return;
      }

      if (!res.ok) {
        throw new Error('Gagal mengambil data gear dari server.');
      }

      const data = await res.json();
      setGears(Array.isArray(data) ? data : []);
    } catch (err) {
      setErrorMsg(err.message || 'Terjadi gangguan jaringan.');
    } finally {
      setLoadingGears(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchGears(token);
    }
  }, [token]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    const endpoint = isRegisterMode ? '/auth/register' : '/auth/login';
    const body = isRegisterMode
      ? { name: authName.trim(), email: authEmail.trim(), password: authPassword }
      : { email: authEmail.trim(), password: authPassword };

    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) {
        setAuthError(
          Array.isArray(data?.message)
            ? data.message.join(', ')
            : data?.message || 'Autentikasi gagal.',
        );
        return;
      }

      if (isRegisterMode) {
        setIsRegisterMode(false);
        setAuthPassword('');
        setAuthError('');
        alert('Registrasi berhasil! Silakan login.');
        return;
      }

      const accessToken = data.accessToken;
      const loggedUser = data.user || { email: authEmail.trim() };

      localStorage.setItem('gv_token', accessToken);
      localStorage.setItem('gv_user', JSON.stringify(loggedUser));
      setToken(accessToken);
      setUser(loggedUser);
      setAuthPassword('');
    } catch {
      setAuthError('Tidak dapat terhubung ke server backend.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('gv_token');
    localStorage.removeItem('gv_user');
    setToken('');
    setUser(null);
    setGears([]);
    setAiDraft(null);
  };

  const handleAddGear = async (newGear) => {
    setErrorMsg('');
    try {
      const res = await fetch(`${API_BASE}/gear`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newGear),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          Array.isArray(data?.message)
            ? data.message.join(', ')
            : data?.message || 'Gagal menambahkan gear.',
        );
        return;
      }

      setGears((prev) => [data, ...prev]);
      setAiDraft(null);
    } catch {
      setErrorMsg('Gagal mengirim data ke backend.');
    }
  };

  const handleDeleteGear = async (id) => {
    setErrorMsg('');
    try {
      const res = await fetch(`${API_BASE}/gear/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        setErrorMsg('Gagal menghapus gear.');
        return;
      }

      setGears((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setErrorMsg('Gagal menghubungi server saat menghapus.');
    }
  };

  // Halaman Login / Register jika belum punya token
  if (!token) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 py-10">
          <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              {isRegisterMode ? 'Daftar Akun GearVault' : 'Masuk ke GearVault'}
            </h2>
            <p className="text-xs text-slate-500 mt-1 mb-5">
              {isRegisterMode
                ? 'Buat akun baru untuk mengelola koleksi gear pribadi.'
                : 'Login untuk mengakses endpoint API yang terproteksi JWT.'}
            </p>

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {isRegisterMode && (
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-600 mb-1">
                    Nama
                  </label>
                  <input
                    type="text"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="Khosy"
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-600 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="khosy@gearvault.test"
                  required
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-600 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  required
                  minLength={6}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              {authError && (
                <p className="text-xs text-rose-600 font-medium">{authError}</p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition disabled:opacity-60 cursor-pointer"
              >
                {authLoading
                  ? 'Memproses...'
                  : isRegisterMode
                    ? 'Register'
                    : 'Login'}
              </button>
            </form>

            <div className="mt-4 pt-4 border-t border-slate-100 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsRegisterMode((prev) => !prev);
                  setAuthError('');
                }}
                className="text-xs text-slate-600 underline hover:text-slate-900 cursor-pointer"
              >
                {isRegisterMode
                  ? 'Sudah punya akun? Login di sini'
                  : 'Belum punya akun? Register di sini'}
              </button>
            </div>
          </div>
        </main>
        <footer className="py-4 text-center text-xs text-slate-400">
          © 2026 GearVault — React + NestJS + JWT Security + AI
        </footer>
      </div>
    );
  }

  // Dashboard Utama setelah login
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 space-y-5">
        <div className="bg-white rounded-2xl border border-slate-200/80 px-5 py-3 flex items-center justify-between shadow-sm">
          <p className="text-sm text-slate-600">
            Login sebagai{' '}
            <span className="font-semibold text-slate-900">
              {user?.name || user?.email || 'User'}
            </span>
          </p>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-xl bg-slate-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-slate-800 transition cursor-pointer"
          >
            Logout
          </button>
        </div>

        {errorMsg && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs text-rose-700 font-medium">
            {errorMsg}
          </div>
        )}

        <GearSummary items={gears} />

        <AiDraftBox token={token} onApplyDraft={setAiDraft} />

        <GearForm onAdd={handleAddGear} draft={aiDraft} />

        {loadingGears ? (
          <p className="text-center text-sm text-slate-500 py-8">
            Memuat koleksi gear...
          </p>
        ) : (
          <GearList items={gears} onDelete={handleDeleteGear} />
        )}
      </main>

      <footer className="py-5 text-center text-xs text-slate-400">
        © 2026 GearVault — React + NestJS + JWT Security + AI
      </footer>
    </div>
  );
}
