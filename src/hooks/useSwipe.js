import { useRef } from 'react';

// <div {...useSwipe((step) => ...)}> step = 1 for a swipe to the left (next), -1 to the right
export function useSwipe(onSwipe) {
  const start = useRef(null);
  return {
    onTouchStart: (event) => {
      const { clientX, clientY } = event.touches[0];
      start.current = { x: clientX, y: clientY };
    },
    onTouchEnd: (event) => {
      if (!start.current) return;
      const { clientX, clientY } = event.changedTouches[0];
      const dx = clientX - start.current.x;
      const dy = clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) onSwipe(dx < 0 ? 1 : -1);
    },
  };
}
