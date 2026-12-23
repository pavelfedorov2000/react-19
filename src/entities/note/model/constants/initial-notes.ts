import type { TNote } from '../types';

/** Лайк этой заметки сервер всегда отклоняет, чтобы было видно откат useOptimistic */
export const REJECTED_LIKE_NOTE_ID = 2;

export const INITIAL_NOTES: readonly TNote[] = [
  {
    id: 1,
    title: 'Поставьте мне лайк',
    text: 'Счётчик изменится сразу, хотя сервер отвечает 0,7 секунды.',
    likesCount: 4,
    isLiked: false,
  },
  {
    id: REJECTED_LIKE_NOTE_ID,
    title: 'А этот лайк сервер отклонит',
    text: 'Счётчик изменится сразу, а потом сам откатится назад.',
    likesCount: 7,
    isLiked: false,
  },
  {
    id: 3,
    title: 'Удалите меня',
    text: 'Карточка исчезнет плавно, остальные подвинутся.',
    likesCount: 0,
    isLiked: false,
  },
];
