import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useLoginFirst } from '@/hooks/useLoginFirst';
import { canBookOnline } from '../utils/packageInfo';

// Opens the booking page (guests log in first), or the enquiry form when there is no
// travel date that can be booked online
export default function BookNowLink({ item }) {
  const loginFirst = useLoginFirst();
  const isOnline = canBookOnline(item);
  const to = isOnline ? ROUTES.book(item.slug) : ROUTES.enquiryFor(item.title);

  return (
    <Link to={to} className="book-btn" onClick={isOnline ? loginFirst(to) : undefined}>
      Book Now
    </Link>
  );
}
