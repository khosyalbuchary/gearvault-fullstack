import GearCard from './GearCard';

export default function GearList({ gears, onDeleteGear, onToggleStatus }) {
  if (gears.length === 0) {
    return (
      <div className="bg-white border border-dashed border-zinc-300 rounded-2xl p-12 text-center">
        <p className="text-sm font-semibold text-zinc-600">Belum ada data Gear</p>
        <p className="text-xs text-zinc-400 mt-1">
          Gunakan form di atas untuk menambahkan koleksi gadget atau sneakers pertamamu.
        </p>
      </div>
    );
  }

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold tracking-tight text-zinc-900">Katalog Koleksi</h2>
        <span className="text-xs text-zinc-500">{gears.length} item ditampilkan</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {gears.map((gear) => (
          <GearCard
            key={gear.id}
            gear={gear}
            onDeleteGear={onDeleteGear}
            onToggleStatus={onToggleStatus}
          />
        ))}
      </div>
    </section>
  );
}