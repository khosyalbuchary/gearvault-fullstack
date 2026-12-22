export default function GearList({ items = [], gears = [], onDelete }) {
  const list = items.length > 0 ? items : gears;

  if (list.length === 0) {
    return (
      <section className="bg-white rounded-2xl border border-slate-200/80 p-8 text-center shadow-sm">
        <p className="text-sm text-slate-500">
          Belum ada data gear. Tambahkan melalui form di atas atau gunakan Asisten Draf AI.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base sm:text-lg font-semibold text-slate-900">
          Katalog Koleksi
        </h2>
        <span className="text-xs text-slate-500">
          {list.length} item ditampilkan
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                  {item.category}
                </span>
                <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                  {item.condition}
                </span>
              </div>

              <h3 className="text-base font-semibold text-slate-900">
                {item.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                SN: {item.serialNumber}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <p className="text-sm font-bold text-slate-900">
                Rp {Number(item.price || 0).toLocaleString('id-ID')}
              </p>
              <button
                type="button"
                onClick={() => onDelete && onDelete(item.id)}
                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-medium text-rose-600 hover:bg-rose-100 transition cursor-pointer"
              >
                Hapus
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
