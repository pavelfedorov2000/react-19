import type { TButtonProps } from '../button';

export type TSubmitButtonProps = Omit<TButtonProps, 'type' | 'disabled'> & {
  pendingText: string;
};
