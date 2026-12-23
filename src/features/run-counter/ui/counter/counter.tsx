import { getCounterButtonText } from '../../lib';
import { COUNTER_STEPS, useCounter } from '../../model';

import { Button, BUTTON_MODS } from '@shared/ui';

import './counter.scss';

export const Counter = () => {
  const { count, step, isRunning, setStep, toggleIsRunning } = useCounter();

  return (
    <div className="counter">
      <output className="counter__value">{count}</output>
      <div className="counter__steps" role="group" aria-label="Шаг счётчика">
        {COUNTER_STEPS.map((counterStep) => (
          <Button
            key={counterStep}
            mods={[BUTTON_MODS.variant.outline, BUTTON_MODS.size.small]}
            aria-pressed={counterStep === step}
            onClick={() => setStep(counterStep)}
          >
            +{counterStep}
          </Button>
        ))}
      </div>
      <Button mods={[BUTTON_MODS.variant.primary]} onClick={toggleIsRunning}>
        {getCounterButtonText(isRunning)}
      </Button>
    </div>
  );
};
