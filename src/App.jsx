import { useState } from 'react';
import { translations } from './i18n';
import MaintenanceEmptyState from './MaintenanceEmptyState';
import MaintenanceHome from './MaintenanceHome';
import AddMaintenanceForm from './AddMaintenanceForm';

function hasData() {
  try {
    return JSON.parse(localStorage.getItem('maintenance_data') || '[]').length > 0;
  } catch {
    return false;
  }
}

export default function App() {
  const [currentView, setCurrentView] = useState(() => hasData() ? 'home' : 'empty');
  const [lang, setLang] = useState(() => localStorage.getItem('app_lang') || 'es');

  const toggleLang = () => {
    const next = lang === 'es' ? 'en' : 'es';
    setLang(next);
    localStorage.setItem('app_lang', next);
  };

  const t = translations[lang];

  const navigateToAdd  = () => setCurrentView('form');
  const navigateToHome = () => setCurrentView(hasData() ? 'home' : 'empty');

  if (currentView === 'empty') {
    return <MaintenanceEmptyState onAdd={navigateToAdd} lang={lang} toggleLang={toggleLang} t={t} />;
  }
  if (currentView === 'home') {
    return <MaintenanceHome onAdd={navigateToAdd} onEmpty={navigateToHome} lang={lang} toggleLang={toggleLang} t={t} />;
  }
  return <AddMaintenanceForm onClose={navigateToHome} lang={lang} t={t} />;
}
