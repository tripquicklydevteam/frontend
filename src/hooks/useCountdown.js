import { useCallback, useEffect, useState } from 'react';

// const [left, start, stop] = useCountdown(); start(30) counts 30 -> 0, one step a second
export function useCountdown() {
  const [left, setLeft] = useState(0);
  const running = left > 0;

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setLeft((value) => value - 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  return [left, setLeft, useCallback(() => setLeft(0), [])];
}
