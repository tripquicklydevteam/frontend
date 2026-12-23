import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { usePage } from '@/hooks/usePage';
import { useTabs } from '@/hooks/useTabs';
import { useBookings } from '../api/accountQueries';
import AccountHead from '../components/AccountHead';
import LoadState from '../components/LoadState';
import HolidayBooking from '../components/trips/HolidayBooking';
import HotelBooking from '../components/trips/HotelBooking';

const TABS = [
  {
    id: 'holiday',
    label: 'Holiday Package',
    icon: '/images/icon-holiday-bw.png',
    render: (booking) => <HolidayBooking key={booking.id} summary={booking} />,
    empty: ['holiday package', 'Explore Holiday Packages', ROUTES.packages],
  },
  {
    id: 'hotel',
    label: 'Hotel & Homestay',
    icon: '/images/icon-hotel-bw.png',
    render: (booking) => <HotelBooking key={booking.id} summary={booking} />,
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
  const queries = { holiday: useBookings('holiday'), hotel: useBookings('hotel') };
  const { tabProps, panelProps } = useTabs(['holiday', 'hotel'], {
    initial: hash === '#hotel' ? 'hotel' : 'holiday', // link: /my-account/trips#hotel
    onSelect: (id) => navigate({ hash: id }, { replace: true, preventScrollReset: true }),
  });

  return (
    <>
      <AccountHead title="My Trips">
        Your Holiday Package, Hotel and Homestay bookings. Pay the next part payment,
        download invoices or cancel a booking.
      </AccountHead>

      <div className="trip-tabs" role="tablist" aria-label="Booking type">
        {TABS.map(({ id, label, icon }) => (
          <button key={id} {...tabProps(id)}>
            <img src={icon} alt="" />
            {label}{' '}
            <span className="tab-count">{queries[id].data?.pages[0].total ?? '…'}</span>
          </button>
        ))}
      </div>

      {TABS.map(({ id, render, empty: [type, linkText, to] }) => (
        <div key={id} className="trip-panel" {...panelProps(id)}>
          <LoadState query={queries[id]}>
            {({ pages }) =>
              pages[0].total === 0 ? (
                <div className="trips-empty">
                  <h3>No {type} bookings yet</h3>
                  <p>When you book a {type}, it will show here.</p>
                  <Link className="btn btn-primary" to={to}>
                    {linkText}
                  </Link>
                </div>
              ) : (
                pages.flatMap(({ bookings }) => bookings).map(render)
              )
            }
          </LoadState>
          {queries[id].hasNextPage && (
            <div className="trips-more">
              <button
                type="button"
                className="btn btn-outline"
                disabled={queries[id].isFetchingNextPage}
                onClick={() => queries[id].fetchNextPage()}
              >
                {queries[id].isFetchingNextPage ? 'Loading...' : 'Show more bookings'}
              </button>
            </div>
          )}
        </div>
      ))}
    </>
  );
}
