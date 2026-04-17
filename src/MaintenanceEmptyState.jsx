import { Wrench, Plus, Gauge } from 'lucide-react';

export default function MaintenanceEmptyState({ onAdd, lang, toggleLang, t }) {
  return (
    <div className="min-h-screen bg-[#F9FAFB] max-w-md mx-auto relative pb-32 font-sans">

      {/* ── Header ── */}
      <header className="p-5 pt-14 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold tracking-wider text-gray-500 mb-1 uppercase">
            {t.myVehicles}
          </p>
          <h1 className="text-2xl font-bold text-[#101828]">
            {t.maintenances}
          </h1>
        </div>
        <button
          onClick={toggleLang}
          className="w-10 h-10 flex items-center justify-center bg-white rounded-full border border-gray-200 shadow-sm text-xs font-bold text-[#101828] hover:bg-gray-50 transition-colors"
          aria-label="Toggle language"
        >
          {lang === 'es' ? 'ES' : 'EN'}
        </button>
      </header>

      {/* ── Body ── */}
      <main className="flex flex-col items-center justify-center px-8 py-16 mt-8">
        <div className="w-32 h-32 rounded-full border-2 border-gray-200 bg-white shadow-sm flex items-center justify-center mb-2">
          <div className="relative">
            <Gauge size={52} className="text-[#101828]" strokeWidth={1.4} />
            <div className="absolute -bottom-1 -right-2 bg-white rounded-full p-0.5 border border-gray-200 shadow-sm">
              <Wrench size={14} className="text-[#101828]" strokeWidth={2.2} />
            </div>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-[#101828] text-center mt-6 leading-snug whitespace-pre-line">
          {t.emptyTitle}
        </h2>

        <p className="text-sm text-gray-500 text-center mt-2.5 leading-relaxed max-w-[250px]">
          {t.emptyDesc}
        </p>

        <div className="flex gap-1.5 mt-8 opacity-30">
          {[...Array(3)].map((_, i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-gray-400"
              style={{ opacity: i === 1 ? 0.8 : 0.4 }}
            />
          ))}
        </div>
      </main>

      {/* ── Fixed Bottom Bar ── */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-gradient-to-t from-[#F9FAFB] via-[#F9FAFB] to-transparent px-5 pb-9 pt-6 z-10">
        <p className="text-center text-xs text-gray-400 mb-3">
          {t.emptyHint}
        </p>
        <button
          onClick={onAdd}
          className="bg-[#101828] text-white rounded-2xl py-[18px] font-semibold w-full text-base active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
        >
          <Plus size={18} strokeWidth={2.5} />
          {t.addMaintenance}
        </button>
      </div>

    </div>
  );
}
