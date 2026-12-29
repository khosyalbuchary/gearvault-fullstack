import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function AiDraftBox({ token, onApplyDraft }) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  const handleGenerateDraft = async (e) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/ai/parse-gear`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.message || 'Gagal membuat draf AI.');
        return;
      }

      onApplyDraft(data.draft);
      setNotice(
        data.draft.normalizedFromFallback
          ? 'Draf dinormalisasi dengan nilai fallback. Periksa form lalu klik "Tambah" untuk menyimpan.'
          : 'Draf terisi ke form. Periksa kembali lalu klik "Tambah" untuk menyimpan ke database.',
      );
    } catch {
      setError('Terjadi gangguan jaringan saat menghubungi backend AI.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm">
      <h2 className="text-base sm:text-lg font-semibold text-slate-900">
        Asisten Draf AI (Human-in-the-Loop)
      </h2>
      <p className="text-xs sm:text-sm text-slate-500 mb-3">
        Hasil AI hanya mengisi form sebagai draf; data baru masuk database setelah kamu klik tombol Tambah.
      </p>

      <form
        onSubmit={handleGenerateDraft}
        className="flex flex-col sm:flex-row gap-2"
      >
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Contoh: Sony FX30 body mint SN-FX30-010 harga 26000000 kategori camera"
          className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition disabled:opacity-60 cursor-pointer shrink-0"
        >
          {loading ? 'Memproses...' : 'Buat Draf'}
        </button>
      </form>

      {error && (
        <p className="mt-2 text-xs text-rose-600 font-medium">{error}</p>
      )}
      {notice && (
        <p className="mt-2 text-xs text-emerald-700 font-medium">{notice}</p>
      )}
    </section>
  );
}
