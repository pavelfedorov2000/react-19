import { use } from 'react';

import { NotesContext } from '../context';

/** use() читает и контекст. В отличие от useContext, его можно вызывать в условии */
export const useNotes = () => {
  const context = use(NotesContext);

  if (!context) {
    throw new Error('useNotes работает только внутри NotesProvider');
  }

  return context;
};
