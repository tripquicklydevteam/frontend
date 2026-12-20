import { useEffect, useRef } from 'react';

// Calls onDismiss on a click outside `ref` or on Escape, while `active` is true
export function useDismiss(ref, active, onDismiss) {
  const callback = useRef(onDismiss);
  useEffect(() => {
    callback.current = onDismiss;
  });

  useEffect(() => {
    if (!active) return undefined;
    const openedAt = performance.now();
    const onClick = (event) => {
      if (event.timeStamp <= openedAt) return; // the same click that opened it
      // composedPath: the clicked element may already be gone (e.g. calendar days)
      if (!event.composedPath().includes(ref.current)) callback.current('outside');
    };
    const onKey = (event) => {
      if (event.key === 'Escape') callback.current('escape');
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [ref, active]);
}
