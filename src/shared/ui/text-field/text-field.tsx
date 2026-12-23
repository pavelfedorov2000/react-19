import type { TTextFieldProps } from './text-field.props';

import { getClassName } from '@shared/lib';

import './text-field.scss';

/** ref — обычный проп, forwardRef больше не нужен */
export const TextField = ({ label, className, ref, ...props }: TTextFieldProps) => (
  <label className={getClassName({ block: 'text-field', className })}>
    <span className="text-field__label">{label}</span>
    <input {...props} ref={ref} className="text-field__input" />
  </label>
);
