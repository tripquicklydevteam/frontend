import { Link, Navigate, useLocation } from 'react-router-dom';
import Icon from '@/components/ui/Icon/Icon';
import { PHONES } from '@/constants/site';
import { ROUTES } from '@/constants/routes';
import { usePage } from '@/hooks/usePage';
import { money } from '@/utils/formatCurrency';

const TEXTS = {
  paid: ['Your booking is confirmed', 'We have received your payment. Thank you!'],
  booked: ['We have received your booking', 'Thank you for booking with Trip Quickly.'],
  unpaid: [
    'Your booking is waiting for payment',
    'The payment was not completed. You can pay in My Trips.',
  ],
  confirming: [
    'We are confirming your payment',
    'Please do not pay again. Check My Trips in a few minutes.',
  ],
};

// Last step of a booking. The data comes from useFinishBooking and stays after a reload.
export default function BookedPage() {
  usePage({
    bodyClass: 'inner-page account-page book-page',
    title: 'Your Booking | Trip Quickly',
  });
  const { state } = useLocation();
  if (!state?.booking) return <Navigate to={ROUTES.trips} replace />;

  const {
    outcome,
    number,
    rows: details = [],
    total,
    dueNow,
    instructions,
  } = state.booking;
  const [title, text] = TEXTS[outcome];
  const isFine = outcome === 'paid' || outcome === 'booked';
  const rows = [
    ['Booking ID', number],
    ...details,
    ['Total amount', money(total)],
    ...(outcome === 'booked' && dueNow > 0 ? [['To pay now', money(dueNow)]] : []),
  ];

  return (
    <main className="book-wrap is-message">
      <section className="acc-card booked-card">
        <span className={isFine ? 'booked-icon' : 'booked-icon is-waiting'}>
          <Icon name={isFine ? 'check' : 'info'} />
        </span>
        <h1>{title}</h1>
        <p>{text}</p>
        {instructions && <p className="booked-how">{instructions}</p>}
        <dl>
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Link className="btn btn-primary" to={ROUTES.trips}>
          Go to My Trips
        </Link>
        <p className="booked-help">
          Need help? Call <a href={PHONES[0].href}>{PHONES[0].label}</a>
        </p>
      </section>
    </main>
  );
}
