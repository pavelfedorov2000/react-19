import { INITIAL_NOTES, REJECTED_LIKE_NOTE_ID } from '../model/constants';
import type { TNote, TNoteDraft } from '../model/types';

/** Фейковый сервер: данные живут в памяти до перезагрузки страницы */
const RESPONSE_DELAY = 700;

let notes: readonly TNote[] = INITIAL_NOTES;

const waitForResponse = () => new Promise((resolve) => setTimeout(resolve, RESPONSE_DELAY));

export const fetchNotes = async () => {
  await waitForResponse();

  return notes;
};

export const createNote = async ({ title, text }: TNoteDraft) => {
  await waitForResponse();

  if (!title) {
    throw new Error('Введите название');
  }

  if (notes.some((note) => note.title.toLowerCase() === title.toLowerCase())) {
    throw new Error('Заметка с таким названием уже есть');
  }

  notes = [{ id: Date.now(), title, text, likesCount: 0, isLiked: false }, ...notes];
};

export const deleteNote = async (id: TNote['id']) => {
  await waitForResponse();

  notes = notes.filter((note) => note.id !== id);
};

export const setNoteLike = async (id: TNote['id'], isLiked: boolean) => {
  await waitForResponse();

  if (id === REJECTED_LIKE_NOTE_ID) {
    throw new Error('Сервер отклонил лайк');
  }

  notes = notes.map((note) =>
    note.id === id && note.isLiked !== isLiked
      ? { ...note, isLiked, likesCount: note.likesCount + (isLiked ? 1 : -1) }
      : note,
  );
};
