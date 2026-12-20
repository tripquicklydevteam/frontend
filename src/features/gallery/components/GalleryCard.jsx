import { plural } from '@/utils/number';

// One album or one video
export default function GalleryCard({ item, onOpen }) {
  const { title, photos, date, info, thumb } = item;
  const isAlbum = Boolean(photos);
  const count = isAlbum && plural(photos.length, 'Photo');
  const note = isAlbum ? date : info;

  return (
    <li className="gallery-card">
      <button
        type="button"
        className={isAlbum ? 'album-open' : 'video-open'}
        aria-label={isAlbum ? `Open album: ${title} (${count})` : `Play video: ${title}`}
        onClick={onOpen}
      >
        <span className="card-thumb">
          <img src={thumb} alt="" loading="lazy" />
          {isAlbum ? (
            <span className="photo-count">{count}</span>
          ) : (
            <span className="play-icon" aria-hidden="true" />
          )}
        </span>
        <span className="card-info">
          <strong>{title}</strong>
          {note && <small>{note}</small>}
        </span>
      </button>
    </li>
  );
}
