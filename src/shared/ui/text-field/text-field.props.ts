import type { ComponentPropsWithoutRef, Ref } from 'react';

export type TTextFieldProps = ComponentPropsWithoutRef<'input'> & {
  label: string;
  ref?: Ref<HTMLInputElement>;
};
