import { useTransition } from 'react';

import type { TNote } from '@entities/note';
import { deleteNote, useNotes } from '@entities/note';

/** startTransition принимает async-функцию, isPending держится до конца запроса */
export const useDeleteNote = (id: TNote['id']) => {
  const { refreshNotes } = useNotes();
  const [isPending, startTransition] = useTransition();

  const removeNote = () => {
    startTransition(async () => {
      await deleteNote(id);
      refreshNotes();
    });
  };

  return { isPending, removeNote };
};
