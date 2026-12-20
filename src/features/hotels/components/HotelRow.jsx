import { Link } from 'react-router-dom';
import PhotoCarousel from '@/components/common/PhotoCarousel';
import Icon from '@/components/ui/Icon/Icon';
import StarRating from '@/components/ui/StarRating/StarRating';
import { ROUTES } from '@/constants/routes';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatNumber } from '@/utils/number';
import { AMENITIES } from '../utils/hotelFilters';

export default function HotelRow({ hotel }) {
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
          {hotel.location}
        </p>
        <div className="row-nearby">
          <span className="row-label">Nearby:</span>
          <ul>
            {hotel.nearby.map((place) => (
              <li key={place}>{place}</li>
            ))}
          </ul>
        </div>
        <ul className="row-amenities">
          {hotel.amenities.map((key) => (
            <li key={key}>
              <Icon name={AMENITIES[key].icon} />
              {AMENITIES[key].label}
            </li>
          ))}
        </ul>
        <p className="row-review">
          <Icon name="google" className="g-logo" />
          <span className="g-score">{hotel.rating.toFixed(1)}</span>
          <span className="g-word">{hotel.ratingWord}</span>
          <span className="g-count">({formatNumber(hotel.reviews)} Google reviews)</span>
        </p>
      </div>
      <div className="row-price">
        <div className="price-wrap">
          <p>
            <del>{formatCurrency(hotel.regularPrice)}</del>
            <span>{hotel.discount}% OFF</span>
          </p>
          <strong>{formatCurrency(hotel.price)}</strong>
          <small>
            Per night <br />+ {formatCurrency(hotel.taxes)} taxes &amp; fees
          </small>
        </div>
        <Link
          to={ROUTES.hotel(hotel.id)}
          className="details-btn"
          aria-label={`Details of ${hotel.name}`}
        >
          Details
        </Link>
      </div>
    </li>
  );
}
