import { useState } from 'react';
import clsx from 'clsx';
import { useSwipe } from '@/hooks/useSwipe';

// Small photo slider with arrows and dots. photos: [{ src, alt }]
export default function PhotoCarousel({ photos, label, className }) {
  const [index, setIndex] = useState(0);
  const total = photos.length;
  const go = (to) => setIndex((to + total) % total); // loops round at both ends
  const swipe = useSwipe((step) => go(index + step));

  return (
    <div
      className={clsx('photo-carousel', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      {...(total > 1 && swipe)}
    >
      <ul
        className="carousel-track"
        style={{ transform: `translateX(${-100 * index}%)` }}
      >
        {photos.map(({ src, alt }, i) => (
          <li key={src} aria-hidden={i !== index}>
            <img src={src} alt={alt} loading="lazy" />
          </li>
        ))}
      </ul>
      {total > 1 && (
        <>
          <button
            type="button"
            className="carousel-prev"
            aria-label="Previous photo"
            onClick={() => go(index - 1)}
          />
          <button
            type="button"
            className="carousel-next"
            aria-label="Next photo"
            onClick={() => go(index + 1)}
          />
          <div className="carousel-dots">
            {photos.map(({ src }, i) => (
              <button
                key={src}
                type="button"
                className={clsx(i === index && 'active')}
                aria-label={`Show photo ${i + 1} of ${total}`}
                aria-current={i === index}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
