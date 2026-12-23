import { COUNTER_BUTTON_TEXTS } from '../../model/constants';

export const getCounterButtonText = (isRunning: boolean) =>
  isRunning ? COUNTER_BUTTON_TEXTS.stop : COUNTER_BUTTON_TEXTS.start;
