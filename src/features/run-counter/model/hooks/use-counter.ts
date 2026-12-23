import { useEffect, useEffectEvent, useState } from 'react';

import { useBooleanState } from '@pavelfedorov/react-shared/hooks';

import { COUNTER_INTERVAL, COUNTER_STEPS } from '../constants';

export const useCounter = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState<number>(COUNTER_STEPS[0]);
  const [isRunning, { toggleState: toggleIsRunning }] = useBooleanState();

  // useEffectEvent всегда видит свежий step, но в зависимости эффекта не входит
  const handleTick = useEffectEvent(() => setCount((prevCount) => prevCount + step));

  // Поэтому смена шага не перезапускает интервал
  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const intervalId = setInterval(() => handleTick(), COUNTER_INTERVAL);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  return { count, step, isRunning, setStep, toggleIsRunning };
};
