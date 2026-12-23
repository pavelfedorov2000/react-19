import { addTransitionType, startTransition, useState } from 'react';

import { getTabTransitionType } from '../../lib';
import { TABS } from '../constants';
import type { TTabId } from '../types';

export const useTabs = () => {
  const [activeTabId, setActiveTabId] = useState<TTabId>(TABS.notes.id);

  // ViewTransition анимирует только обновления внутри перехода, тип говорит, в какую сторону
  const selectTab = (tabId: TTabId) => {
    startTransition(() => {
      addTransitionType(getTabTransitionType(activeTabId, tabId));
      setActiveTabId(tabId);
    });
  };

  return { activeTabId, selectTab };
};
