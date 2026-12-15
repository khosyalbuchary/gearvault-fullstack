export default function GearCard({ gear, onDelete, onToggleCondition }) {
  const badgeStyle = {
    Mint: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    New: 'bg-sky-50 text-sky-700 border-sky-200',
    Good: 'bg-amber-50 text-amber-700 border-amber-200',
    Used: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <article className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between gap-4 min-w-0">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {gear.category}
          </span>

          <button
            type="button"
            onClick={() => onToggleCondition(gear)}
            title="Klik untuk ubah kondisi"
            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium transition cursor-pointer shrink-0 ${
              badgeStyle[gear.condition] || badgeStyle.Used
            }`}
          >
            {gear.condition}
          </button>
        </div>

        <h3 className="text-base font-semibold text-slate-900 break-words">
          {gear.name}
        </h3>
        <p className="text-xs text-slate-500 mt-1 break-all">
          SN: {gear.serialNumber}
        </p>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <span className="text-sm sm:text-base font-bold text-amber-700 truncate">
          Rp {Number(gear.price).toLocaleString('id-ID')}
        </span>

        <button
          type="button"
          onClick={() => onDelete(gear.id)}
          className="rounded-lg border border-rose-200 bg-rose-50/60 px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-100 transition cursor-pointer shrink-0"
        >
          Hapus
        </button>
      </div>
    </article>
  );
}