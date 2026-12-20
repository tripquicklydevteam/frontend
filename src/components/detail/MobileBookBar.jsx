import { useEffect, useState } from 'react';
import clsx from 'clsx';

// Phones: fixed "Book Now" bar, shown once the price box (watch) has scrolled away
export default function MobileBookBar({ watch, label, price, children }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { rootMargin: '-70px 0px 0px 0px' },
    );
    observer.observe(watch.current);
    return () => observer.disconnect();
  }, [watch]);

  return (
    <div className={clsx('mobile-book-bar', show && 'show')} inert={!show}>
      <div className="mobile-book-price">
        <small>{label}</small>
        <strong>{price}</strong>
      </div>
      {children}
    </div>
  );
}
