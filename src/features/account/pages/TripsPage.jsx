import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { usePage } from '@/hooks/usePage';
import { useTabs } from '@/hooks/useTabs';
import { useBookings } from '../api/accountQueries';
import AccountHead from '../components/AccountHead';
import HolidayBooking from '../components/trips/HolidayBooking';
import HotelBooking from '../components/trips/HotelBooking';

const TABS = [
  {
    id: 'holiday',
    label: 'Holiday Package',
    icon: '/images/icon-holiday-bw.png',
    empty: ['holiday package', 'Explore Holiday Packages', ROUTES.packages],
  },
  {
    id: 'hotel',
    label: 'Hotel',
    icon: '/images/icon-hotel-bw.png',
    empty: ['hotel', 'Explore Hotels', ROUTES.hotels],
  },
];

export default function TripsPage() {
  usePage({
    bodyClass: 'inner-page account-page trips-page',
    title: 'My Trips | Trip Quickly',
    description:
      'Your Trip Quickly Holiday Package and Hotel bookings, part payments and invoices.',
  });
  const { hash } = useLocation();
  const navigate = useNavigate();
  const { data: bookings } = useBookings();
  const { tabProps, panelProps } = useTabs(['holiday', 'hotel'], {
    initial: hash === '#hotel' ? 'hotel' : 'holiday', // link: /my-account/trips#hotel
    onSelect: (id) => navigate({ hash: id }, { replace: true, preventScrollReset: true }),
  });

  return (
    <>
      <AccountHead title="My Trips">
        Your Holiday Package and Hotel bookings. Pay the next part payment, download
        invoices or cancel a booking.
      </AccountHead>

      <div className="trip-tabs" role="tablist" aria-label="Booking type">
        {TABS.map(({ id, label, icon }) => (
          <button key={id} {...tabProps(id)}>
            <img src={icon} alt="" />
            {label} <span className="tab-count">{bookings?.[id].length ?? 0}</span>
          </button>
        ))}
      </div>

      {TABS.map(({ id, empty: [type, linkText, to] }) => (
        <div key={id} className="trip-panel" {...panelProps(id)}>
          {bookings?.[id].map((booking) =>
            id === 'holiday' ? (
              <HolidayBooking key={booking.id} booking={booking} />
            ) : (
              <HotelBooking key={booking.id} booking={booking} />
            ),
          )}
          {bookings?.[id].length === 0 && (
            <div className="trips-empty">
              <h3>No {type} bookings yet</h3>
              <p>When you book a {type}, it will show here.</p>
              <Link className="btn btn-primary" to={to}>
                {linkText}
              </Link>
            </div>
          )}
        </div>
      ))}
    </>
  );
}
