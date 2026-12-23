import { startTransition, useState } from 'react';
import type { PropsWithChildren } from 'react';

import { fetchNotes } from '../../api';
import { NotesContext } from '../../model';

export const NotesProvider = ({ children }: PropsWithChildren) => {
  const [notesPromise, setNotesPromise] = useState(fetchNotes);

  // В переходе React держит старый список на экране, пока не загрузится новый
  const refreshNotes = () => {
    startTransition(() => setNotesPromise(fetchNotes()));
  };

  // Контекст рендерится сам, без .Provider. useMemo не нужен: значение запомнит React Compiler
  return <NotesContext value={{ notesPromise, refreshNotes }}>{children}</NotesContext>;
};
