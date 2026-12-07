export default function GearSummary({ gears }) {
  const totalGear = gears.length;
  const mintCount = gears.filter((g) => g.condition === 'Mint' || g.condition === 'New').length;
  const otherCount = totalGear - mintCount;
  const totalAssetValue = gears.reduce((sum, g) => sum + Number(g.price), 0);

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Total Gear</p>
        <p className="text-2xl font-bold text-zinc-900 mt-1">{totalGear} Item</p>
      </div>
      <div className="bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Mint / New</p>
        <p className="text-2xl font-bold text-emerald-700 mt-1">{mintCount} Item</p>
      </div>
      <div className="bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Used / Good</p>
        <p className="text-2xl font-bold text-amber-700 mt-1">{otherCount} Item</p>
      </div>
      <div className="bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Total Nilai Aset</p>
        <p className="text-lg sm:text-xl font-bold text-zinc-900 mt-1">
          Rp {totalAssetValue.toLocaleString('id-ID')}
        </p>
      </div>
    </section>
  );
}