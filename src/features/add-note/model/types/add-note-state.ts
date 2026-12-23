import type { TNoteDraft } from '@entities/note';

export type TAddNoteState = TNoteDraft & {
  error?: string;
};
