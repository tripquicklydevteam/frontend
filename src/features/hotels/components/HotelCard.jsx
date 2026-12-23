import { Link } from 'react-router-dom';
import Icon from '@/components/ui/Icon/Icon';
import { ROUTES } from '@/constants/routes';
import { formatCurrency } from '@/utils/formatCurrency';

// className, style and inert come from the Slider
export default function HotelCard({ hotel, ...slideProps }) {
  return (
    <li {...slideProps}>
      <article className="hotel-card">
        <div className="hotel-thumb">
          <img
            src={hotel.photos[0]?.src}
            alt={`${hotel.name}, ${hotel.city}`}
            loading="lazy"
          />
          {hotel.discount > 0 && (
            <span className="discount-tag">{hotel.discount}% OFF</span>
          )}
        </div>
        <div className="hotel-body">
          <h3>{hotel.name}</h3>
          <p className="hotel-location">
            <Icon name="pin" />
            {hotel.address}
          </p>
          {hotel.highlights[0] && <p className="hotel-room">{hotel.highlights[0]}</p>}
          <ul className="amenity-chips">
            {hotel.amenities.slice(0, 3).map(({ key, label }) => (
              <li key={key}>{label}</li>
            ))}
          </ul>
          <div className="hotel-price">
            <p>
              <strong>{formatCurrency(hotel.price)}</strong> <small>/ night</small>
            </p>
            <p className="price-tax">+ {formatCurrency(hotel.taxes)} taxes &amp; fees</p>
          </div>
          <Link
            to={ROUTES.hotel(hotel.id)}
            className="btn-details"
            aria-label={`Details of ${hotel.name}`}
          >
            Details
          </Link>
        </div>
      </article>
    </li>
  );
}
