import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const AUTH_URL = `${API_URL}/auth`;

export default function AuthForm({ onAuthSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const endpoint = isRegister ? `${AUTH_URL}/register` : `${AUTH_URL}/login`;
      const payload = isRegister ? { name, email, password } : { email, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        const msg = Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message;
        throw new Error(msg || 'Autentikasi gagal');
      }

      if (isRegister) {
        setSuccessMsg('Registrasi berhasil! Silakan login dengan akun baru.');
        setIsRegister(false);
        setPassword('');
      } else {
        localStorage.setItem('gearvault_token', data.accessToken);
        localStorage.setItem('gearvault_user', JSON.stringify(data.user));
        onAuthSuccess(data.accessToken, data.user);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-zinc-900">
          {isRegister ? 'Buat Akun GearVault' : 'Masuk ke GearVault'}
        </h2>
        <p className="text-sm text-zinc-500">
          {isRegister
            ? 'Daftar akun baru untuk mengelola inventaris gear.'
            : 'Login untuk mengakses endpoint API yang terproteksi JWT.'}
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
          {error}
        </div>
      )}

      {successMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-zinc-600 mb-1">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Khosy Al Buchary"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-zinc-600 mb-1">
            Email
          </label>
          <input
            type="email"
            required
            placeholder="khosy@gearvault.test"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-zinc-600 mb-1">
            Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            placeholder="Minimal 6 karakter"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 px-4 rounded-xl bg-zinc-900 text-white text-sm font-semibold hover:bg-zinc-800 transition disabled:opacity-50"
        >
          {loading ? 'Memproses...' : isRegister ? 'Daftar Akun' : 'Login'}
        </button>
      </form>

      <div className="pt-2 border-t border-zinc-100 text-center">
        <button
          type="button"
          onClick={() => {
            setIsRegister(!isRegister);
            setError('');
            setSuccessMsg('');
          }}
          className="text-sm font-medium text-zinc-700 hover:text-zinc-900 underline"
        >
          {isRegister
            ? 'Sudah punya akun? Login di sini'
            : 'Belum punya akun? Register di sini'}
        </button>
      </div>
    </div>
  );
}
