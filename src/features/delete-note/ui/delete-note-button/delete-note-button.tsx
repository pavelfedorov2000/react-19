import { useDeleteNote } from '../../model';
import type { TDeleteNoteButtonProps } from './delete-note-button.props';

import { Button, BUTTON_MODS } from '@shared/ui';

export const DeleteNoteButton = ({ note }: TDeleteNoteButtonProps) => {
  const { isPending, removeNote } = useDeleteNote(note.id);

  return (
    <Button
      mods={[BUTTON_MODS.variant.outline, BUTTON_MODS.size.small]}
      disabled={isPending}
      aria-label={`Удалить заметку «${note.title}»`}
      onClick={removeNote}
    >
      Удалить
    </Button>
  );
};
