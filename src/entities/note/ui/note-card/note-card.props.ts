import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import type { TNote } from '../../model';

export type TNoteCardProps = Omit<ComponentPropsWithoutRef<'article'>, 'children'> & {
  note: TNote;
  actionsSlot: ReactNode;
};
