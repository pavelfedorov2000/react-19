import { useActionState, useRef } from 'react';
import type { FragmentInstance } from 'react';

import { useNotes } from '@entities/note';
import { submitNote } from '../../lib';
import { EMPTY_FORM_STATE } from '../constants';
import type { TAddNoteState } from '../types';

/**
 * useActionState хранит результат последней отправки.
 * После неё React сам сбрасывает форму к defaultValue: при успехе там пусто, при ошибке — введённое.
 */
export const useAddNote = () => {
  const { refreshNotes } = useNotes();
  const fieldsRef = useRef<FragmentInstance>(null);

  const [state, formAction] = useActionState(
    async (_prevState: TAddNoteState, formData: FormData) => {
      const nextState = await submitNote(formData);

      if (!nextState.error) {
        refreshNotes();
      }

      // Фокус встаёт на первое поле внутри фрагмента
      fieldsRef.current?.focus();

      return nextState;
    },
    EMPTY_FORM_STATE,
  );

  return { state, formAction, fieldsRef };
};
