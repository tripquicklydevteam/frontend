import { Link } from 'react-router-dom';
import PhotoCarousel from '@/components/common/PhotoCarousel';
import Icon from '@/components/ui/Icon/Icon';
import StarRating from '@/components/ui/StarRating/StarRating';
import { ROUTES } from '@/constants/routes';
import { formatCurrency } from '@/utils/formatCurrency';
import { plural } from '@/utils/number';
import { amenityIcon } from '../utils/hotelData';

// stayQuery: dates and guests of the search, the hotel page shows the prices for them
export default function HotelRow({ hotel, stayQuery }) {
  return (
    <li className="hotel-row">
      <PhotoCarousel
        className="row-thumb"
        photos={hotel.photos}
        label={`${hotel.name} photos`}
      />
      <div className="row-info">
        <h3>
          {hotel.name}{' '}
          <StarRating rating={hotel.stars} label={`${hotel.stars} star hotel`} />
        </h3>
        <p className="row-location">
          <Icon name="pin" />
          {hotel.address}
        </p>
        {hotel.highlights.length > 0 && (
          <div className="row-nearby">
            <span className="row-label">Highlights:</span>
            <ul>
              {hotel.highlights.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
        )}
        <ul className="row-amenities">
          {hotel.amenities.slice(0, 5).map(({ key, label }) => (
            <li key={key}>
              <Icon name={amenityIcon(key)} />
              {label}
            </li>
          ))}
        </ul>
        {hotel.reviews > 0 && (
          <p className="row-review">
            <span className="g-score">{hotel.rating.toFixed(1)}</span>
            <span className="g-word">{hotel.ratingWord}</span>
            <span className="g-count">({plural(hotel.reviews, 'guest review')})</span>
          </p>
        )}
      </div>
      <div className="row-price">
        <div className="price-wrap">
          {hotel.discount > 0 && (
            <p>
              <span>{hotel.discount}% OFF</span>
            </p>
          )}
          <strong>{formatCurrency(hotel.price)}</strong>
          <small>
            Per night <br />+ {formatCurrency(hotel.taxes)} taxes &amp; fees
          </small>
        </div>
        <Link
          to={`${ROUTES.hotel(hotel.id)}?${stayQuery}`}
          className="details-btn"
          aria-label={`Details of ${hotel.name}`}
        >
          Details
        </Link>
      </div>
    </li>
  );
}
