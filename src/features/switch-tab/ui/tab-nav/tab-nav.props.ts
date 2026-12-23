import type { ComponentPropsWithoutRef } from 'react';

import type { TTabId } from '../../model';

export type TTabNavProps = Omit<ComponentPropsWithoutRef<'nav'>, 'children'> & {
  activeTabId: TTabId;
  onTabSelect: (tabId: TTabId) => void;
};
