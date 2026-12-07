import { useEffect, useState } from 'react';
import Header from './components/Header';
import GearSummary from './components/GearSummary';
import GearForm from './components/GearForm';
import GearList from './components/GearList';

const API_URL = 'http://localhost:3000/gear';

export default function App() {
  const [gears, setGears] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchGears = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Gagal mengambil data dari server NestJS');
      const data = await res.json();
      setGears(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGears();
  }, []);

  const handleAddGear = async (newGear) => {
    try {
      setError('');
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newGear),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = Array.isArray(data.message) ? data.message.join(', ') : data.message;
        throw new Error(msg || 'Gagal menambah data');
      }
      fetchGears();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteGear = async (id) => {
    try {
      setError('');
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Gagal menghapus gear');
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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ condition: nextCondition }),
      });
      if (!res.ok) throw new Error('Gagal mengubah kondisi');
      fetchGears();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-100 text-zinc-900">
      <Header subtitle="Kurasi Koleksi Tech Gear — Terhubung ke NestJS API" />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {error && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
            {error}
          </div>
        )}

        <GearSummary gears={gears} />
        <GearForm onAddGear={handleAddGear} />

        {loading ? (
          <p className="text-center text-sm text-zinc-500 py-8">Memuat data dari backend...</p>
        ) : (
          <GearList
            gears={gears}
            onDeleteGear={handleDeleteGear}
            onToggleStatus={handleToggleCondition}
          />
        )}
      </main>

      <footer className="bg-white border-t border-zinc-200 py-5 text-center text-xs text-zinc-500">
        &copy; 2026 GearVault &mdash; React + NestJS MVC
      </footer>
    </div>
  );
}