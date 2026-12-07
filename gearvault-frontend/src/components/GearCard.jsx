export default function GearCard({ gear, onDeleteGear, onToggleStatus }) {
  const isMint = gear.condition === 'Mint' || gear.condition === 'New';

  return (
    <div className="bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-700 text-xs font-semibold">
            {gear.category}
          </span>
          <button
            type="button"
            onClick={() => onToggleStatus(gear)}
            title="Klik untuk ubah kondisi"
            className={`px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition ${
              isMint
                ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
            }`}
          >
            {gear.condition}
          </button>
        </div>

        <h3 className="text-base font-bold text-zinc-900 leading-snug">{gear.name}</h3>
        <p className="text-xs text-zinc-500 mt-0.5">SN: {gear.serialNumber}</p>
      </div>

      <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
        <span className="text-sm font-bold text-amber-700">
          Rp {Number(gear.price).toLocaleString('id-ID')}
        </span>
        <button
          type="button"
          onClick={() => onDeleteGear(gear.id)}
          className="px-3 py-1 rounded-lg border border-rose-200 text-rose-600 text-xs font-semibold hover:bg-rose-50 transition cursor-pointer"
        >
          Hapus
        </button>
      </div>
    </div>
  );
}