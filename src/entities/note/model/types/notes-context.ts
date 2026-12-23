import type { TNote } from './note';

export type TNotesContext = {
  /** Сам промис, а не данные: его читает use() внутри Suspense */
  notesPromise: Promise<readonly TNote[]>;
  refreshNotes: () => void;
};
