import { TAB_LIST, TRANSITION_TYPES } from '../../model/constants';
import type { TTabId } from '../../model/types';

const getTabIndex = (tabId: TTabId) => TAB_LIST.findIndex(({ id }) => id === tabId);

export const getTabTransitionType = (currentTabId: TTabId, nextTabId: TTabId) =>
  getTabIndex(nextTabId) > getTabIndex(currentTabId)
    ? TRANSITION_TYPES.forward
    : TRANSITION_TYPES.back;
