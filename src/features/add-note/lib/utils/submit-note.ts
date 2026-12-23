import { createNote } from '@entities/note';
import { EMPTY_FORM_STATE, NOTE_FIELDS } from '../../model/constants';
import type { TAddNoteState } from '../../model/types';

import { getErrorMessage } from '@shared/lib';

/** Отправляет заметку и возвращает следующее состояние формы */
export const submitNote = async (formData: FormData): Promise<TAddNoteState> => {
  const draft = {
    title: String(formData.get(NOTE_FIELDS.title) ?? '').trim(),
    text: String(formData.get(NOTE_FIELDS.text) ?? '').trim(),
  };

  try {
    await createNote(draft);

    return EMPTY_FORM_STATE;
  } catch (error) {
    return { ...draft, error: getErrorMessage(error) };
  }
};
