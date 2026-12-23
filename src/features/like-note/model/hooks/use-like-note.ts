import { startTransition, useOptimistic, useState } from 'react';

import type { TNote } from '@entities/note';
import { setNoteLike, useNotes } from '@entities/note';
import { getNoteWithLike } from '../../lib';

import { getErrorMessage } from '@shared/lib';

/** useOptimistic показывает ожидаемый результат сразу и сам возвращает настоящий, когда Action закончится */
export const useLikeNote = (note: TNote) => {
  const { refreshNotes } = useNotes();
  const [error, setError] = useState<string>();
  const [optimisticNote, setOptimisticLike] = useOptimistic(note, getNoteWithLike);

  const toggleLike = () => {
    const isLiked = !optimisticNote.isLiked;

    startTransition(async () => {
      setOptimisticLike(isLiked);

      try {
        await setNoteLike(note.id, isLiked);
        refreshNotes();
      } catch (likeError) {
        // После await обновления снова нужно оборачивать в startTransition
        startTransition(() => setError(getErrorMessage(likeError)));
      }
    });
  };

  return {
    isLiked: optimisticNote.isLiked,
    likesCount: optimisticNote.likesCount,
    error,
    toggleLike,
  };
};
