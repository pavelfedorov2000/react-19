import type { TNoteDraft } from '@entities/note';
import type { TAddNoteState } from '../types';

export const NOTE_FIELDS = {
  title: 'title',
  text: 'text',
} as const satisfies Record<keyof TNoteDraft, string>;

export const EMPTY_FORM_STATE: TAddNoteState = { title: '', text: '' };
