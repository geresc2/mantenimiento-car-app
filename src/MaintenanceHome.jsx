import { useState, useEffect } from 'react';
import { Trash2, Plus } from 'lucide-react';

const capitalize = (str) => str ? str.charAt(0).toUpperCase() + str.slice(1) : '';

export default function MaintenanceHome({ onAdd, onEmpty, lang, toggleLang, t }) {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('maintenance_data') || '[]');
    setRecords(data);
  }, []);

  const handleDelete = (id) => {
    const updated = records.filter(r => r.id !== id);
    setRecords(updated);
    localStorage.setItem('maintenance_data', JSON.stringify(updated));
    if (updated.length === 0 && onEmpty) onEmpty();
  };

  // Resolve display label for type using current lang
  const typeLabel = (type) => t.types[type]?.label ?? capitalize(type);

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

      {/* ── Record List ── */}
      <div className="px-5 flex flex-col gap-4">
        {records.map(record => {
          const emoji    = t.types[record.type]?.emoji ?? '🔧';
          const subtitle = record.brand || record.details || '—';
          const nextVal  = record.nextMileage
            ? `${Number(record.nextMileage).toLocaleString()} km`
            : record.currentMileage
            ? `${Number(record.currentMileage).toLocaleString()} km`
            : '—';

          return (
            <div
              key={record.id}
              className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm relative transition-all"
            >
              {/* Row 1 — Badge + Delete */}
              <div className="flex justify-between items-start">
                <span className="bg-emerald-50 text-emerald-600 text-xs font-bold px-3 py-1.5 rounded-full">
                  {t.completed}
                </span>
                <button
                  onClick={() => handleDelete(record.id)}
                  className="text-gray-300 hover:text-red-500 transition-colors p-1 -mt-1 -mr-1"
                  aria-label="Delete record"
                >
                  <Trash2 size={18} strokeWidth={1.8} />
                </button>
              </div>

              {/* Row 2 — Emoji + Title */}
              <div className="flex items-center gap-3 mt-4">
                <span className="bg-gray-50 p-2 rounded-full text-xl leading-none flex-shrink-0">
                  {emoji}
                </span>
                <p className="text-lg font-bold text-[#101828] truncate">
                  {typeLabel(record.type)}{subtitle && subtitle !== '—' ? ` · ${subtitle}` : ''}
                </p>
              </div>

              {/* Row 3 — Data grid */}
              <div className="grid grid-cols-2 mt-4 pt-4 border-t border-gray-50">
                <div>
                  <p className="text-xs text-gray-400">{t.doneOn}</p>
                  <p className="text-sm font-semibold text-[#101828] mt-0.5">
                    {record.date || '—'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">{t.next}</p>
                  <p className="text-sm font-semibold text-[#101828] mt-0.5">
                    {nextVal}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Fixed Bottom Bar ── */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-gradient-to-t from-[#F9FAFB] via-[#F9FAFB] to-transparent px-5 pb-9 pt-6 z-10">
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
