import { useState } from 'react';
import Dialog from '@/components/ui/Dialog/Dialog';
import { useBodyClass } from '@/hooks/useBodyClass';
import { useSwipe } from '@/hooks/useSwipe';

const SHOWN = 5; // photos in the grid on desktop

// Big photo + 4 small ones. Click any photo to open the viewer.
export default function HotelGallery({ photos }) {
  const [viewer, setViewer] = useState(null); // photo number, null = closed
  const more = photos.length - SHOWN;

  return (
    <>
      <section className="detail-gallery" aria-label="Hotel photos">
        <ul className="gallery-grid">
          {photos.map(({ src, alt }, i) => {
            const isLastShown = more > 0 && i === SHOWN - 1;
            return (
              <li key={src}>
                <button
                  type="button"
                  aria-label={
                    isLastShown ? `View all ${photos.length} photos` : undefined
                  }
                  onClick={() => setViewer(i)}
                >
                  <img src={src} alt={alt} loading={i > 3 ? 'lazy' : undefined} />
                  {isLastShown && <span className="more-photos">+{more} Photos</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
      {viewer !== null && (
        <Lightbox photos={photos} start={viewer} onClose={() => setViewer(null)} />
      )}
    </>
  );
}

function Lightbox({ photos, start, onClose }) {
  const [index, setIndex] = useState(start);
  const go = (step) => setIndex((index + step + photos.length) % photos.length);
  const swipe = useSwipe(go);
  useBodyClass('no-scroll');
  const photo = photos[index];

  return (
    <Dialog
      className="gallery-lightbox"
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') go(-1);
        if (event.key === 'ArrowRight') go(1);
      }}
      {...swipe}
    >
      <button
        type="button"
        className="lightbox-close"
        aria-label="Close photo viewer"
        onClick={onClose}
      />
      <figure>
        <img src={photo.src} alt={photo.alt} />
        <figcaption>
          <span className="lightbox-caption">{photo.alt}</span>{' '}
          <span className="lightbox-count">
            {index + 1} / {photos.length}
          </span>
        </figcaption>
      </figure>
      <button
        type="button"
        className="lightbox-prev"
        aria-label="Previous photo"
        onClick={() => go(-1)}
      />
      <button
        type="button"
        className="lightbox-next"
        aria-label="Next photo"
        onClick={() => go(1)}
      />
    </Dialog>
  );
}
