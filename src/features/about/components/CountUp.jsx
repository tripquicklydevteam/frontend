import { useEffect, useRef, useState } from 'react';
import { formatNumber } from '@/utils/number';

const DURATION = 1600;

// Counts from 0 to `end` the first time it is seen
export default function CountUp({ end }) {
  const ref = useRef(null);
  const [value, setValue] = useState(end);

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || !('IntersectionObserver' in window)) return undefined;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start;
      const step = (time) => {
        start ??= time;
        const progress = Math.min((time - start) / DURATION, 1);
        setValue(Math.round(end * (1 - (1 - progress) ** 3))); // slows down at the end
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end]);

  return (
    <span className="count" ref={ref}>
      {formatNumber(value)}
    </span>
  );
}
