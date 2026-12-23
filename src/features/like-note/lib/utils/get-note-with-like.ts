import type { TNote } from '@entities/note';

export const getNoteWithLike = (note: TNote, isLiked: boolean): TNote =>
  note.isLiked === isLiked
    ? note
    : { ...note, isLiked, likesCount: note.likesCount + (isLiked ? 1 : -1) };
