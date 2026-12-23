import type { TNoteCardProps } from './note-card.props';

import { getClassName } from '@shared/lib';

import './note-card.scss';

export const NoteCard = ({ note, actionsSlot, className, ...props }: TNoteCardProps) => (
  <article {...props} className={getClassName({ block: 'note-card', className })}>
    <h3 className="note-card__title">{note.title}</h3>
    {note.text && <p>{note.text}</p>}
    <div className="note-card__actions">{actionsSlot}</div>
  </article>
);
