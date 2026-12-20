import { useLayoutEffect } from 'react';

// Adds a class to <body> while `active` is true, e.g. "no-scroll" behind an open panel
export function useBodyClass(className, active = true) {
  useLayoutEffect(() => {
    if (!active) return undefined;
    document.body.classList.add(className);
    return () => document.body.classList.remove(className);
  }, [className, active]);
}
