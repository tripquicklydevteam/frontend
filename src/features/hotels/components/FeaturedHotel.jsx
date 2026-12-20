import { useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import Icon from '@/components/ui/Icon/Icon';
import StarRating from '@/components/ui/StarRating/StarRating';
import { PHONES } from '@/constants/site';
import { formatCurrency } from '@/utils/formatCurrency';
import { FEATURED_HOTEL as HOTEL } from '../data/featuredHotel';

// Big card of our own resort
export default function FeaturedHotel() {
  return (
    <section className="featured-hotel" id="featured" aria-labelledby="featured-name">
      <div className="featured-head">
        <p className="featured-kicker">Our Own Property</p>
        <h2>Stay with Trip Quickly</h2>
      </div>
      <article className="featured-card">
        <span className="own-badge">Trip Quickly Exclusive</span>
        <FeaturedGallery />
        <div className="featured-info">
          <h3 id="featured-name">
            {HOTEL.name}{' '}
            <StarRating rating={HOTEL.stars} label={`${HOTEL.stars} star resort`} />
          </h3>
          <div className="featured-meta">
            <p className="hotel-location">
              <Icon name="pin" />
              {HOTEL.location}
            </p>
            <a
              className="google-review"
              href={HOTEL.reviewUrl}
              target="_blank"
              rel="noopener"
            >
              <Icon name="google" className="g-logo" />
              <span className="g-score">{HOTEL.rating}</span>
              <StarRating rating={HOTEL.rating} className="google-stars" />
              <span className="g-count">Google reviews</span>
            </a>
          </div>
          <div className="info-block">
            <h4>Nearby</h4>
            <ul className="nearby-list">
              {HOTEL.nearby.map((place) => (
                <li key={place}>{place}</li>
              ))}
            </ul>
          </div>
          <div className="info-block">
            <h4>Amenities</h4>
            <ul className="amenity-list">
              {HOTEL.amenities.map(([icon, label]) => (
                <li key={label}>
                  <Icon name={icon} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <div className="featured-book">
            <div className="price-box">
              <p className="price-old">
                <del>{formatCurrency(HOTEL.regularPrice)}</del>{' '}
                <span className="price-off">{HOTEL.discount}% off</span>
              </p>
              <p className="price-now">
                {formatCurrency(HOTEL.price)} <small>/ night</small>
              </p>
              <p className="price-tax">
                + {formatCurrency(HOTEL.taxes)} taxes &amp; fees
              </p>
            </div>
            <div className="book-actions">
              {/* TODO: open this hotel's own page when its rooms are in the hotels API */}
              <Link to="/enquiry?type=hotel&place=Srinagar" className="btn-primary">
                View Details
              </Link>
              <a href={PHONES[0].href} className="btn-outline">
                <Icon name="phone-hotel" />
                Call to Book
              </a>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}

function FeaturedGallery() {
  const { photos, name, discount } = HOTEL;
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);

  // fade out, load the new photo, then show it
  const choose = (i) => {
    setActive(i);
    const image = new Image();
    image.onload = () => setShown(i);
    image.onerror = image.onload;
    image.src = photos[i].big;
  };

  return (
    <div className="featured-gallery">
      <figure className="featured-main">
        <img
          src={photos[shown].big}
          alt={`${name}, Srinagar`}
          className={clsx('featured-main-img', shown !== active && 'is-fading')}
          width="900"
          height="600"
        />
        <figcaption className="discount-tag">{discount}% OFF</figcaption>
      </figure>
      <ul className="featured-thumbs" aria-label="More photos">
        {photos.map(({ thumb }, i) => (
          <li key={thumb}>
            <button
              type="button"
              className={clsx(i === active && 'active')}
              aria-pressed={i === active}
              onClick={() => choose(i)}
            >
              <img src={thumb} alt={`Photo ${i + 1} of Habak Resort`} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
