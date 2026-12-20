import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Dialog from '@/components/ui/Dialog/Dialog';
import { useBodyClass } from '@/hooks/useBodyClass';
import { useSwipe } from '@/hooks/useSwipe';

// Popup for an album (photos + thumbnails) or a video
export default function GalleryViewer({ item, onClose }) {
  const { title, photos, kind, src } = item;
  const total = photos?.length ?? 0;
  const thumbsRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(''); // photo on screen: the old one stays until the new one is ready
  useBodyClass('no-scroll');

  const want = photos?.[index];
  useEffect(() => {
    if (!want) return undefined;
    let active = true;
    const image = new Image();
    image.onload = () => active && setLoaded(want);
    image.onerror = image.onload;
    image.src = want;
    thumbsRef.current.children[index]?.scrollIntoView({
      block: 'nearest',
      inline: 'center',
    });
    return () => {
      active = false;
    };
  }, [want, index]);

  const go = (step) => total > 1 && setIndex((index + step + total) % total);
  const swipe = useSwipe(go);

  return (
    <Dialog
      className={clsx(
        'gallery-viewer',
        photos ? 'is-photo' : 'is-video',
        total === 1 && 'single',
        kind === 'facebook' && 'is-facebook',
      )}
      aria-labelledby="viewer-title"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') go(-1);
        if (event.key === 'ArrowRight') go(1);
      }}
    >
      <div className="viewer-head">
        <h2 id="viewer-title">{title}</h2>
        <span className="viewer-count">{total > 1 && `${index + 1} / ${total}`}</span>
        <button
          type="button"
          className="viewer-close"
          aria-label="Close"
          onClick={onClose}
        />
      </div>
      <div className="viewer-stage" {...swipe}>
        <img
          className={clsx('viewer-img', loaded !== want && 'is-loading')}
          src={loaded || undefined}
          alt={photos ? `${title} - photo ${index + 1} of ${total}` : ''}
        />
        <div className="viewer-frame">
          {src && (
            <iframe
              src={kind === 'youtube' ? `${src}?autoplay=1&rel=0` : src}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}
        </div>
        <button
          type="button"
          className="viewer-prev"
          aria-label="Previous photo"
          onClick={() => go(-1)}
        />
        <button
          type="button"
          className="viewer-next"
          aria-label="Next photo"
          onClick={() => go(1)}
        />
      </div>
      <ul className="viewer-thumbs" aria-label="All photos in this album" ref={thumbsRef}>
        {photos?.map((photo, i) => (
          <li key={photo}>
            <button
              type="button"
              className={clsx(i === index && 'active')}
              aria-label={`Photo ${i + 1}`}
              aria-current={i === index || undefined}
              onClick={() => setIndex(i)}
            >
              <img src={photo} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
