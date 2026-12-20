import Icon from '@/components/ui/Icon/Icon';
import { useShare } from '@/hooks/useShare';
import { formatCurrency } from '@/utils/formatCurrency';

export default function HotelPriceBox({ hotel, room, onBook, ref }) {
  const [message, share] = useShare();
  return (
    <div className="side-box price-box" ref={ref}>
      <h3 className="side-head">Lowest Price per Night</h3>
      <div className="price-info">
        <p>
          <del>{formatCurrency(room.regularPrice)}</del>
          <span>{room.discount}% OFF</span>
        </p>
        <strong>{formatCurrency(room.price)}</strong>
        <small className="price-note">
          + {formatCurrency(room.taxes)} taxes &amp; fees &middot; {room.name}
        </small>
        <p className="side-review">
          <Icon name="google" className="g-logo" />
          <b>{hotel.rating.toFixed(1)}</b>
          <span className="g-word">{hotel.ratingWord}</span>
        </p>
      </div>
      <div className="price-btn">
        <a href="#tab-rooms" className="book-btn" onClick={onBook}>
          Book Now
        </a>
        <button
          type="button"
          className="share-btn"
          onClick={() =>
            share({
              title: document.title,
              text: hotel.name,
              url: window.location.href.split('#')[0],
            })
          }
        >
          Share
        </button>
        <p className="share-msg" role="status">
          {message}
        </p>
      </div>
    </div>
  );
}
