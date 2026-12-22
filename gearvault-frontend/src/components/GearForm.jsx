import { useEffect, useState } from 'react';

export default function GearForm({ onAdd, draft }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Camera');
  const [serialNumber, setSerialNumber] = useState('');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState('Mint');

  useEffect(() => {
    if (!draft) return;
    setName(draft.name || '');
    setCategory(draft.category || 'Camera');
    setSerialNumber(draft.serialNumber || '');
    setPrice(draft.price ? String(draft.price) : '');
    setCondition(draft.condition || 'Mint');
  }, [draft]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !serialNumber.trim() || !price) return;

    await onAdd({
      name: name.trim(),
      category,
      serialNumber: serialNumber.trim(),
      price: Number(price),
      condition,
    });

    setName('');
    setSerialNumber('');
    setPrice('');
    setCondition('Mint');
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-base sm:text-lg font-semibold text-slate-900">
          Tambah Koleksi Gear
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Data akan dikirim langsung ke REST API NestJS.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end"
      >
        <div className="lg:col-span-3">
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Nama Gear
          </label>
          <input
            type="text"
            placeholder="Contoh: Sony FX30"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>

        <div className="lg:col-span-2">
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Kategori
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
          >
            <option value="Camera">Camera</option>
            <option value="Lens">Lens</option>
            <option value="Audio">Audio</option>
            <option value="Stabilizer">Stabilizer</option>
            <option value="Sneakers">Sneakers</option>
            <option value="Laptop">Laptop</option>
          </select>
        </div>

        <div className="lg:col-span-3">
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Serial Number
          </label>
          <input
            type="text"
            placeholder="SN-FX30-004"
            value={serialNumber}
            onChange={(e) => setSerialNumber(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>

        <div className="lg:col-span-2">
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Harga (Rp)
          </label>
          <input
            type="number"
            min="0"
            placeholder="25000000"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>

        <div className="sm:col-span-2 lg:col-span-2 flex gap-2">
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            aria-label="Kondisi"
            className="w-1/2 lg:w-auto rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
          >
            <option value="Mint">Mint</option>
            <option value="New">New</option>
            <option value="Good">Good</option>
            <option value="Used">Used</option>
          </select>

          <button
            type="submit"
            className="w-1/2 lg:w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition cursor-pointer"
          >
            Tambah
          </button>
        </div>
      </form>
    </section>
  );
}
