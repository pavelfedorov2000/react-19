import { Activity, ViewTransition } from 'react';

import { getActivityMode } from '../../lib';
import { TAB_ENTER_CLASSES, TAB_EXIT_CLASSES } from '../../model';
import type { TTabPanelProps } from './tab-panel.props';

import { getClassName } from '@shared/lib';

import './tab-panel.scss';

/**
 * Activity прячет вкладку, но не размонтирует её: состояние и введённый текст остаются,
 * а эффекты останавливаются до возвращения.
 */
export const TabPanel = ({ isActive, className, ...props }: TTabPanelProps) => (
  <Activity mode={getActivityMode(isActive)}>
    <ViewTransition default="none" enter={TAB_ENTER_CLASSES} exit={TAB_EXIT_CLASSES}>
      <section {...props} className={getClassName({ block: 'tab-panel', className })} />
    </ViewTransition>
  </Activity>
);
