import { useState } from 'react';

export default function GearForm({ onAddGear }) {
  const [itemName, setItemName] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('Keyboard');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState('Dimiliki');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!itemName.trim() || !brand.trim() || Number(price) <= 0) return;

    onAddGear({
      id: Date.now(),
      itemName: itemName.trim(),
      brand: brand.trim(),
      category,
      price: Number(price),
      status,
    });

    setItemName('');
    setBrand('');
    setCategory('Keyboard');
    setPrice('');
    setStatus('Dimiliki');
  };

  return (
    <section className="bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-bold tracking-tight text-zinc-900">Tambah Koleksi Gear</h2>
        <p className="text-xs text-zinc-500">Tambahkan perangkat setup atau sneakers baru ke katalog pribadimu.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1">Nama Gear</label>
          <input
            type="text"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="Contoh: Sony Alpha A6400"
            required
            className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:border-zinc-900 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1">Brand</label>
          <input
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            placeholder="Contoh: Sony"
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
            <option value="Keyboard">Keyboard</option>
            <option value="Audio">Audio</option>
            <option value="Mouse">Mouse</option>
            <option value="Sneakers">Sneakers</option>
            <option value="Kamera">Kamera</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1">Harga (Rp)</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="1500000"
            min="1"
            required
            className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:border-zinc-900 transition"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:border-zinc-900 transition"
          >
            <option value="Dimiliki">Dimiliki</option>
            <option value="Wishlist">Wishlist</option>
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