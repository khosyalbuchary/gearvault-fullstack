export default function GearSummary({ items = [], gears = [] }) {
  const list = items.length > 0 ? items : gears;
  const totalGear = list.length;
  const mintCount = list.filter((item) => {
    const cond = String(item.condition || '').toLowerCase();
    return cond === 'mint' || cond === 'new';
  }).length;
  const usedCount = totalGear - mintCount;
  const totalValue = list.reduce(
    (sum, item) => sum + (Number(item.price) || 0),
    0,
  );

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-sm">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Total Gear
        </p>
        <p className="mt-1 text-xl sm:text-2xl font-bold text-slate-900">
          {totalGear} Item
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-sm">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Mint / New
        </p>
        <p className="mt-1 text-xl sm:text-2xl font-bold text-emerald-700">
          {mintCount} Item
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-sm">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Used / Good
        </p>
        <p className="mt-1 text-xl sm:text-2xl font-bold text-amber-700">
          {usedCount} Item
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-sm">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Total Nilai Aset
        </p>
        <p className="mt-1 text-xl sm:text-2xl font-bold text-slate-900">
          Rp {totalValue.toLocaleString('id-ID')}
        </p>
      </div>
    </section>
  );
}
