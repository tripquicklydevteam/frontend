import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { formatDate } from '@/utils/date';
import { formatCurrency } from '@/utils/formatCurrency';
import { mediaUrl } from '@/utils/mediaUrl';
import { getIncludes, getPrice, getSaleNote } from '../utils/packageInfo';
import DayNight from './DayNight';

// Tour card (<li>) for the package list and the Similar Tour slider.
// slideProps (className, style, inert) come from the Slider.
export default function PackageCard({ item, className = '', ...slideProps }) {
  const { featured_image: image, pricing } = item;
  const { price, regularPrice, discount, currency } = getPrice(pricing);
  const saleNote = getSaleNote(pricing);
  const includes = getIncludes(item);
  const scope = item.package_data?.trip_scope;

  return (
    <li className={`tour-card ${className}`.trim()} {...slideProps}>
      <div className="tour-thumb">
        <img
          src={mediaUrl(image?.absoluteUrl) ?? '/images/tour-list-thumb.jpg'}
          srcSet={mediaUrl(image?.srcset)}
          sizes="(max-width: 767px) 100vw, 560px"
          alt={image?.alternativeText || item.title}
          loading="lazy"
        />
        {/premium/i.test(pricing?.packageType) && (
          <span className="premium-tag">Premium</span>
        )}
      </div>
      <div className="tour-title">
        <div className="tour-title-name">
          <h3>{item.title}</h3>
          {(scope || pricing?.fromDate) && (
            <ul className="stay-place">
              {scope && <li>{scope}&nbsp;&nbsp;</li>}
              {pricing?.fromDate && (
                <li>
                  Next trip <span>{formatDate(pricing.fromDate)}</span>
                </li>
              )}
            </ul>
          )}
        </div>
        <DayNight item={item} />
      </div>
      <div className="tour-info">
        <div className="tour-feature">
          {includes.length > 0 && (
            <>
              <h4>Include</h4>
              <ul>
                {includes.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </>
          )}
          {item.excerpt && (
            <>
              <h4>Tour Highlight</h4>
              <ul>
                <li>{item.excerpt}</li>
              </ul>
            </>
          )}
        </div>
        <div className="tour-price">
          {discount > 0 && (
            <p>
              <del>{formatCurrency(regularPrice, currency)}</del>
              <span>{discount}% OFF</span>
            </p>
          )}
          {price != null && (
            <>
              <strong>{formatCurrency(price, currency)}</strong>
              <small>
                Cost per Adult <br />
                Include applicable taxes
              </small>
              {saleNote && <small className="sale-note">{saleNote}</small>}
            </>
          )}
          <Link
            to={ROUTES.package(item.slug)}
            className="details-btn"
            aria-label={`Details of ${item.title}`}
          >
            Details
          </Link>
        </div>
      </div>
    </li>
  );
}
