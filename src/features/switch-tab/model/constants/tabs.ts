export const TABS = {
  notes: { id: 'notes', title: 'Заметки' },
  counter: { id: 'counter', title: 'Счётчик' },
  features: { id: 'features', title: 'Что где' },
} as const;

/** Порядок вкладок задаёт направление анимации */
export const TAB_LIST = Object.values(TABS);
