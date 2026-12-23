import { useShare } from '@/hooks/useShare';
import { formatCurrency } from '@/utils/formatCurrency';

// offer: the cheapest one that can be booked, undefined when the hotel is full
export default function HotelPriceBox({ hotel, offer, onBook, ref }) {
  const [message, share] = useShare();
  return (
    <div className="side-box price-box" ref={ref}>
      <h3 className="side-head">Lowest Price per Night</h3>
      <div className="price-info">
        {offer ? (
          <>
            {hotel.discount > 0 && (
              <p>
                <span>{hotel.discount}% OFF</span>
              </p>
            )}
            <strong>{formatCurrency(offer.price)}</strong>
            <small className="price-note">
              + {formatCurrency(offer.taxes)} taxes &amp; fees &middot; {offer.name}
            </small>
          </>
        ) : (
          <small className="price-note">No room for these dates and guests.</small>
        )}
        {hotel.reviews > 0 && (
          <p className="side-review">
            <b>{hotel.rating.toFixed(1)}</b>
            <span className="g-word">{hotel.ratingWord}</span>
          </p>
        )}
      </div>
      <div className="price-btn">
        <a href="#tab-rooms" className="book-btn" onClick={onBook}>
          {offer ? 'Book Now' : 'Change Dates'}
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
