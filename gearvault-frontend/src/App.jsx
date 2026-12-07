import { useState } from 'react';
import Header from './components/Header';
import GearSummary from './components/GearSummary';
import GearForm from './components/GearForm';
import GearList from './components/GearList';

export default function App() {
  const [gears, setGears] = useState([
    {
      id: 1,
      itemName: 'Keychron K2 Pro Mechanical',
      brand: 'Keychron',
      category: 'Keyboard',
      price: 1450000,
      status: 'Dimiliki',
    },
    {
      id: 2,
      itemName: 'WH-1000XM5 Wireless',
      brand: 'Sony',
      category: 'Audio',
      price: 4200000,
      status: 'Dimiliki',
    },
    {
      id: 3,
      itemName: 'Air Jordan 1 Low OG',
      brand: 'Nike',
      category: 'Sneakers',
      price: 2199000,
      status: 'Wishlist',
    },
  ]);

  const handleAddGear = (newGear) => {
    setGears([newGear, ...gears]);
  };

  const handleDeleteGear = (id) => {
    setGears(gears.filter((item) => item.id !== id));
  };

  const handleToggleStatus = (id) => {
    setGears(
      gears.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'Dimiliki' ? 'Wishlist' : 'Dimiliki' }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-100 text-zinc-900">
      <Header subtitle="Kurasi Koleksi Tech Gear & Sneakers Pribadi" />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        <GearSummary gears={gears} />
        <GearForm onAddGear={handleAddGear} />
        <GearList
          gears={gears}
          onDeleteGear={handleDeleteGear}
          onToggleStatus={handleToggleStatus}
        />
      </main>

      <footer className="bg-white border-t border-zinc-200 py-5 text-center text-xs text-zinc-500">
        &copy; 2026 GearVault &mdash; Built with React &amp; Tailwind CSS
      </footer>
    </div>
  );
}