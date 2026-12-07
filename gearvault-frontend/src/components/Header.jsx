export default function Header({ subtitle }) {
  return (
    <header className="bg-white/90 backdrop-blur border-b border-zinc-200 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-zinc-900">
            Gear<span className="text-amber-700">Vault</span>
          </h1>
          <p className="text-xs text-zinc-500">{subtitle}</p>
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-semibold w-fit">
          React Personal Inventory
        </span>
      </div>
    </header>
  );
}