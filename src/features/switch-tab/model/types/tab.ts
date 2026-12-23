import type { TABS } from '../constants';

export type TTabId = (typeof TABS)[keyof typeof TABS]['id'];
