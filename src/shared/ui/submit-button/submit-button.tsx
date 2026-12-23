import { useFormStatus } from 'react-dom';

import { Button } from '../button';
import type { TSubmitButtonProps } from './submit-button.props';

/** useFormStatus: кнопка сама узнаёт об отправке формы, в которой стоит, без пропса isLoading */
export const SubmitButton = ({ pendingText, children, ...props }: TSubmitButtonProps) => {
  const { pending: isPending } = useFormStatus();

  return (
    <Button {...props} type="submit" disabled={isPending}>
      {isPending ? pendingText : children}
    </Button>
  );
};
