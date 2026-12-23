import type { ComponentPropsWithoutRef } from 'react';

export type TTabPanelProps = ComponentPropsWithoutRef<'section'> & {
  isActive: boolean;
};
