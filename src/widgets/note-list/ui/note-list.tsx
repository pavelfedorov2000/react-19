import { use, ViewTransition } from 'react';

import { DeleteNoteButton } from '@features/delete-note';
import { LikeNoteButton } from '@features/like-note';
import { NoteCard, useNotes } from '@entities/note';

import './note-list.scss';

export const NoteList = () => {
  const { notesPromise } = useNotes();
  // use() приостанавливает компонент, пока промис не готов. Загрузку показывает Suspense выше
  const notes = use(notesPromise);

  if (!notes.length) {
    return <p>Заметок нет. Добавьте первую.</p>;
  }

  return (
    <ul className="note-list">
      {notes.map((note) => (
        // Каждая карточка сама анимирует появление, удаление и сдвиг
        <ViewTransition key={note.id}>
          <li>
            <NoteCard
              note={note}
              actionsSlot={
                <>
                  <LikeNoteButton note={note} />
                  <DeleteNoteButton note={note} />
                </>
              }
            />
          </li>
        </ViewTransition>
      ))}
    </ul>
  );
};
