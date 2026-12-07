import { useState } from 'react';

export default function GearForm({ onAddGear }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Camera');
  const [serialNumber, setSerialNumber] = useState('');
  const [condition, setCondition] = useState('Mint');
  const [price, setPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !serialNumber.trim() || Number(price) < 0) return;

    onAddGear({
      name: name.trim(),
      category,
      serialNumber: serialNumber.trim(),
      condition,
      price: Number(price),
    });

    setName('');
    setSerialNumber('');
    setPrice('');
  };

  return (
    <section className="bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-bold tracking-tight text-zinc-900">Tambah Koleksi Gear</h2>
        <p className="text-xs text-zinc-500">Data akan dikirim langsung ke REST API NestJS.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1">Nama Gear</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Sony FX30"
            required
            className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:border-zinc-900 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1">Kategori</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:border-zinc-900 transition"
          >
            <option value="Camera">Camera</option>
            <option value="Lens">Lens</option>
            <option value="Audio">Audio</option>
            <option value="Stabilizer">Stabilizer</option>
            <option value="Lighting">Lighting</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1">Serial Number</label>
          <input
            type="text"
            value={serialNumber}
            onChange={(e) => setSerialNumber(e.target.value)}
            placeholder="SN-FX30-004"
            required
            className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:border-zinc-900 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1">Harga (Rp)</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="25000000"
            min="0"
            required
            className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:border-zinc-900 transition"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:border-zinc-900 transition"
          >
            <option value="New">New</option>
            <option value="Mint">Mint</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
          </select>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-zinc-900 text-white text-sm font-semibold hover:bg-zinc-700 transition shrink-0 cursor-pointer"
          >
            Tambah
          </button>
        </div>
      </form>
    </section>
  );
}