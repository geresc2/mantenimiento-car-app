export const translations = {
  es: {
    // Header
    myVehicles:    'MIS VEHÍCULOS',
    maintenances:  'Mantenimientos',

    // Empty State
    emptyTitle:    '¡Aún no has realizado\nun mantenimiento!',
    emptyDesc:     'Registra tu primer servicio para empezar a cuidar tu carro.',
    emptyHint:     'Es gratis y toma menos de 1 minuto',
    addMaintenance:'Añadir mantenimiento',

    // Home
    completed:     'Completado',
    doneOn:        'Realizado',
    next:          'Próximo',

    // Form — shell
    newService:    'Nuevo Servicio',
    serviceType:   'Tipo de servicio',
    serviceDetails:'Detalles del servicio',
    brand:         'Marca',
    brandPlace:    'ej. Michelin, Brembo…',
    date:          'Fecha',
    mileage:       'Kilometraje',
    totalCost:     'Costo total',
    reminder:      'Recordatorio',
    schedReminder: 'Agendar Recordatorio',
    reminderDesc:  'Lo agendaremos en el calendario de tu dispositivo',
    save:          'Guardar Mantenimiento',
    saved:         '¡Guardado!',

    // ICS strings
    icsTitle:      'Mantenimiento',
    icsMileage:    'Kilometraje actual',
    icsNext:       'Próximo a los',
    icsCost:       'Costo',
    icsService:    'Servicio',

    // Service type config
    types: {
      aceite:  { label: 'Aceite',  emoji: '🛢️', formLabel: 'Marca y viscosidad', place: 'ej. Mobil 1 5W-30',            hasBrand: false, next: 'Cambiar en (km)',   sugg: '+ 5,000 km'  },
      frenos:  { label: 'Frenos',  emoji: '🛑', formLabel: 'Servicio',            place: 'ej. Cambio de pastillas',       hasBrand: true,  next: 'Próxima revisión', sugg: '+ 5,000 km'  },
      llantas: { label: 'Llantas', emoji: '🚗', formLabel: 'Servicio',            place: 'ej. Llantas nuevas o Rotación', hasBrand: true,  next: 'Próxima revisión', sugg: '+ 10,000 km' },
      otro:    { label: 'Otro',    emoji: '➕', formLabel: 'Descripción',          place: 'ej. Cambio de batería',         hasBrand: false, next: 'Próxima revisión', sugg: 'Opcional'    },
    },
  },

  en: {
    // Header
    myVehicles:    'MY VEHICLES',
    maintenances:  'Maintenances',

    // Empty State
    emptyTitle:    "You haven't logged any\nmaintenance yet!",
    emptyDesc:     'Log your first service to start taking care of your car.',
    emptyHint:     "It's free and takes less than 1 minute",
    addMaintenance:'Add maintenance',

    // Home
    completed:     'Completed',
    doneOn:        'Done on',
    next:          'Next',

    // Form — shell
    newService:    'New Service',
    serviceType:   'Service type',
    serviceDetails:'Service details',
    brand:         'Brand',
    brandPlace:    'e.g. Michelin, Brembo…',
    date:          'Date',
    mileage:       'Mileage',
    totalCost:     'Total cost',
    reminder:      'Reminder',
    schedReminder: 'Schedule Reminder',
    reminderDesc:  "We'll schedule it in your device calendar",
    save:          'Save Maintenance',
    saved:         'Saved!',

    // ICS strings
    icsTitle:      'Maintenance',
    icsMileage:    'Current mileage',
    icsNext:       'Next at',
    icsCost:       'Cost',
    icsService:    'Service',

    // Service type config
    types: {
      aceite:  { label: 'Oil',    emoji: '🛢️', formLabel: 'Brand & Viscosity', place: 'e.g. Mobil 1 5W-30',            hasBrand: false, next: 'Change at (km)',  sugg: '+ 5,000 km'  },
      frenos:  { label: 'Brakes', emoji: '🛑', formLabel: 'Service',           place: 'e.g. Front brake pad change',   hasBrand: true,  next: 'Next revision',   sugg: '+ 5,000 km'  },
      llantas: { label: 'Tires',  emoji: '🚗', formLabel: 'Service',           place: 'e.g. New tires or Rotation',    hasBrand: true,  next: 'Next revision',   sugg: '+ 10,000 km' },
      otro:    { label: 'Other',  emoji: '➕', formLabel: 'Description',        place: 'e.g. Battery replacement',      hasBrand: false, next: 'Next revision',   sugg: 'Optional'    },
    },
  },
};
