import { TAB_LIST } from '../../model';
import type { TTabNavProps } from './tab-nav.props';

import { Button, BUTTON_MODS } from '@shared/ui';
import { getClassName } from '@shared/lib';

import './tab-nav.scss';

export const TabNav = ({ activeTabId, onTabSelect, className, ...props }: TTabNavProps) => (
  <nav {...props} className={getClassName({ block: 'tab-nav', className })}>
    {TAB_LIST.map(({ id, title }) => (
      <Button
        key={id}
        mods={[BUTTON_MODS.variant.outline]}
        aria-current={id === activeTabId ? 'page' : undefined}
        onClick={() => onTabSelect(id)}
      >
        {title}
      </Button>
    ))}
  </nav>
);
