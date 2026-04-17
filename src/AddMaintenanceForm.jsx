import { useState } from 'react';
import { X, Droplets, Octagon, Disc3, PlusCircle, Bell, Check } from 'lucide-react';

const TYPE_ICONS = { aceite: Droplets, frenos: Octagon, llantas: Disc3, otro: PlusCircle };

const localToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// ── ICS generator ───────────────────────────────────────────────
const pad = (n) => String(n).padStart(2, '0');
const toICSDate = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;

const generateAndDownloadICS = (formData, t) => {
  const base  = new Date();
  const event = new Date(base.getFullYear(), base.getMonth() + 6, base.getDate());
  const now   = new Date();
  const stamp = `${toICSDate(now)}T${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}Z`;

  const label   = t.types[formData.type]?.label ?? formData.type;
  const summary = `${t.icsTitle}: ${label} - ${formData.brand || formData.details || t.icsService}`;
  const desc    = `${t.icsMileage}: ${formData.currentMileage || '—'}. ${t.icsNext}: ${formData.nextMileage || '—'} km. ${t.icsCost}: $${formData.cost || '0'}.`;

  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AutoMant//APP',
    'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    `UID:${Date.now()}@automant`, `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${toICSDate(event)}`,
    `DTEND;VALUE=DATE:${toICSDate(event)}`,
    `SUMMARY:${summary}`, `DESCRIPTION:${desc}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  window.open(url, '_blank');
  // Limpiamos después de un delay para dar tiempo al navegador de leer el blob
  setTimeout(() => URL.revokeObjectURL(url), 10000);
};

// ── Component ───────────────────────────────────────────────────
const INITIAL = {
  type: 'aceite', details: '', brand: '',
  date: localToday(), currentMileage: '', nextMileage: '', cost: '',
  calendarSync: false,
};

export default function AddMaintenanceForm({ onClose, t }) {
  const [formData, setFormData]   = useState(INITIAL);
  const [isSuccess, setIsSuccess] = useState(false);

  const set = (key, val) => setFormData(prev => ({ ...prev, [key]: val }));

  const handleTypeChange = (type) =>
    setFormData(prev => ({ ...prev, type, details: '', brand: '' }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.calendarSync) generateAndDownloadICS(formData, t);
    const record   = { id: Date.now(), ...formData };
    const existing = JSON.parse(localStorage.getItem('maintenance_data') || '[]');
    localStorage.setItem('maintenance_data', JSON.stringify([...existing, record]));
    setIsSuccess(true);
    setTimeout(() => onClose?.(), 1200);
  };

  const cfg = t.types[formData.type];

  const inputCls = 'bg-[#F9FAFB] border-none rounded-xl p-4 text-[#101828] w-full mt-1 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#101828]';
  const labelCls = 'text-sm font-semibold text-gray-700 ml-1';

  return (
    <div className="min-h-screen bg-[#F9FAFB] max-w-md mx-auto relative pb-32 font-sans">

      {/* ── Fixed Header ── */}
      <header className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-[#F9FAFB] border-b border-gray-100 px-5 pt-14 pb-5 flex items-center justify-between z-10">
        <button
          type="button" onClick={onClose}
          className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 bg-white text-[#101828] active:scale-95 transition-transform"
          aria-label="Close"
        >
          <X size={17} strokeWidth={2.2} />
        </button>
        <h1 className="font-bold text-lg text-[#101828] text-center flex-1">{t.newService}</h1>
        <div className="w-9" />
      </header>

      <form onSubmit={handleSubmit} className="pt-36 px-5 flex flex-col gap-6">

        {/* ── Section 1: Service type ── */}
        <section>
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3 px-1">
            {t.serviceType}
          </p>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(t.types).map(([key, typeData]) => {
              const active = formData.type === key;
              const Icon   = TYPE_ICONS[key];
              return (
                <button
                  key={key} type="button"
                  onClick={() => handleTypeChange(key)}
                  className={[
                    'border rounded-3xl p-5 flex flex-col items-center gap-2.5 text-sm transition-all active:scale-[0.98]',
                    active
                      ? 'border-[#101828] bg-slate-100 text-[#101828] font-bold ring-2 ring-[#101828] ring-offset-2 ring-offset-[#F9FAFB]'
                      : 'bg-white border-gray-200 text-gray-500 font-medium hover:border-gray-300',
                  ].join(' ')}
                >
                  <span className={[
                    'w-11 h-11 rounded-2xl flex items-center justify-center text-2xl transition-colors',
                    active ? 'bg-[#101828]/10' : 'bg-gray-50',
                  ].join(' ')}>
                    {Icon
                      ? <Icon size={22} strokeWidth={active ? 2.2 : 1.8} className={active ? 'text-[#101828]' : 'text-gray-400'} />
                      : typeData.emoji}
                  </span>
                  {typeData.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* ── Section 2: Dynamic fields ── */}
        <section>
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3 px-1">
            {t.serviceDetails}
          </p>
          <div className="bg-white px-6 py-5 rounded-3xl shadow-sm flex flex-col gap-4">

            <div>
              <label className={labelCls}>{cfg.formLabel}</label>
              <input type="text" placeholder={cfg.place} value={formData.details}
                onChange={e => set('details', e.target.value)} className={inputCls} />
            </div>

            {cfg.hasBrand && (
              <div>
                <label className={labelCls}>{t.brand}</label>
                <input type="text" placeholder={t.brandPlace} value={formData.brand}
                  onChange={e => set('brand', e.target.value)} className={inputCls} />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>{t.date}</label>
                <input type="date" value={formData.date}
                  onChange={e => set('date', e.target.value)}
                  className={inputCls + ' appearance-none'} />
              </div>
              <div>
                <label className={labelCls}>{t.mileage}</label>
                <div className="relative mt-1">
                  <input type="number" placeholder="50,000" value={formData.currentMileage}
                    onChange={e => set('currentMileage', e.target.value)}
                    className="bg-[#F9FAFB] border-none rounded-xl p-4 pr-9 text-[#101828] w-full text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#101828]" />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-300">km</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-0">
                <label className={labelCls}>{cfg.next}</label>
                <span className="text-[10px] font-bold text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded-full ml-2">
                  {cfg.sugg}
                </span>
              </div>
              <div className="relative mt-1">
                <input
                  type={cfg.sugg === 'Opcional' || cfg.sugg === 'Optional' ? 'text' : 'number'}
                  placeholder={cfg.sugg === 'Opcional' || cfg.sugg === 'Optional' ? cfg.sugg : '5,000'}
                  value={formData.nextMileage}
                  onChange={e => set('nextMileage', e.target.value)}
                  className="bg-[#F9FAFB] border-none rounded-xl p-4 pr-9 text-[#101828] w-full text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#101828]"
                />
                {cfg.sugg !== 'Opcional' && cfg.sugg !== 'Optional' && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-300">km</span>
                )}
              </div>
            </div>

            <div>
              <label className={labelCls}>{t.totalCost}</label>
              <div className="relative mt-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-400">$</span>
                <input type="number" placeholder="0.00" value={formData.cost}
                  onChange={e => set('cost', e.target.value)}
                  className="bg-[#F9FAFB] border-none rounded-xl p-4 pl-8 text-[#101828] w-full text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#101828]" />
              </div>
            </div>

          </div>
        </section>

        {/* ── Section 3: Calendar toggle ── */}
        <section className="mb-2">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3 px-1">
            {t.reminder}
          </p>
          <div className="flex justify-between items-center bg-white px-5 py-4 rounded-3xl shadow-sm">
            <div className="flex items-center gap-3">
              <span className={[
                'w-9 h-9 rounded-xl flex items-center justify-center transition-colors flex-shrink-0',
                formData.calendarSync ? 'bg-[#10B981]/15' : 'bg-gray-100',
              ].join(' ')}>
                <Bell size={16} strokeWidth={2} className={formData.calendarSync ? 'text-[#10B981]' : 'text-gray-400'} />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#101828]">{t.schedReminder}</p>
                <p className="text-xs text-gray-400 mt-0.5">{t.reminderDesc}</p>
              </div>
            </div>
            <button
              type="button" role="switch" aria-checked={formData.calendarSync}
              onClick={() => set('calendarSync', !formData.calendarSync)}
              className={[
                'relative w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none flex-shrink-0 ml-3',
                formData.calendarSync ? 'bg-[#10B981]' : 'bg-gray-200',
              ].join(' ')}
            >
              <span className={[
                'absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200',
                formData.calendarSync ? 'translate-x-6' : 'translate-x-0',
              ].join(' ')} />
            </button>
          </div>
        </section>

      </form>

      {/* ── Fixed Bottom Bar ── */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-5 pt-4 pb-9 z-10">
        <button
          onClick={handleSubmit} disabled={isSuccess}
          className={[
            'rounded-2xl w-full p-4 font-semibold text-base text-white transition-all duration-300 ease-in-out flex items-center justify-center gap-2',
            isSuccess ? 'bg-[#10B981] scale-[0.98]' : 'bg-[#101828] active:scale-[0.98]',
          ].join(' ')}
        >
          {isSuccess ? (
            <><Check size={20} strokeWidth={2.5} className="animate-bounce" />{t.saved}</>
          ) : t.save}
        </button>
      </div>

    </div>
  );
}
