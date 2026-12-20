import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

export default function OfferBox() {
  return (
    <div className="offer-box">
      <h3 className="panel-head">Offer</h3>
      <Link to={ROUTES.enquiry}>
        <img
          src="/images/tour-list-offer-thumb.jpg"
          alt="Explore our Puja offer - get up to 10% off"
        />
      </Link>
    </div>
  );
}
