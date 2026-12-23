export const TRANSITION_TYPES = {
  forward: 'tab-forward',
  back: 'tab-back',
} as const;

/** Тип перехода → класс анимации, стили в tab-panel.scss */
export const TAB_ENTER_CLASSES = {
  [TRANSITION_TYPES.forward]: 'enter-from-right',
  [TRANSITION_TYPES.back]: 'enter-from-left',
  default: 'none',
} as const;

export const TAB_EXIT_CLASSES = {
  [TRANSITION_TYPES.forward]: 'exit-to-left',
  [TRANSITION_TYPES.back]: 'exit-to-right',
  default: 'none',
} as const;
