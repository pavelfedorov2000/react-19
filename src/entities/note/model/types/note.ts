export type TNote = {
  id: number;
  title: string;
  text: string;
  likesCount: number;
  isLiked: boolean;
};

export type TNoteDraft = Pick<TNote, 'title' | 'text'>;
