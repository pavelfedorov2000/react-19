import { useLikeNote } from '../../model';
import type { TLikeNoteButtonProps } from './like-note-button.props';

import { Button, BUTTON_MODS } from '@shared/ui';

import './like-note-button.scss';

export const LikeNoteButton = ({ note }: TLikeNoteButtonProps) => {
  const { isLiked, likesCount, error, toggleLike } = useLikeNote(note);

  return (
    <>
      <Button
        mods={[BUTTON_MODS.variant.outline, BUTTON_MODS.size.small]}
        aria-pressed={isLiked}
        onClick={toggleLike}
      >
        Нравится · {likesCount}
      </Button>
      {error && (
        <span className="like-note-button-error" role="alert">
          {error}
        </span>
      )}
    </>
  );
};
