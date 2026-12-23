import { Link, useParams, useSearchParams } from 'react-router-dom';
import PageMessage from '@/components/common/PageMessage';
import { ROUTES } from '@/constants/routes';
import { LoadState, useProfile } from '@/features/account';
import { readHotelSearch, toStayQuery, useHotelDetails } from '@/features/hotels';
import { usePage } from '@/hooks/usePage';
import StayForm from '../components/StayForm';

// /hotels/:slug/book?room=1&rate=2&checkin=...&checkout=...&rooms=1&adults=2&children=0
export default function StayBookingPage() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const stay = readHotelSearch(params);
  const details = useHotelDetails(slug, stay);
  const profile = useProfile();
  const hotel = details.data;

  usePage({
    bodyClass: 'inner-page account-page book-page',
    title: `Book ${hotel?.name ?? 'Your Stay'} | Trip Quickly`,
  });

  // null = this hotel does not exist
  const waiting = [details, profile].find(({ data }) => data === undefined);
  if (waiting) {
    return (
      <main className="book-wrap is-message">
        <LoadState query={waiting}>{() => null}</LoadState>
      </main>
    );
  }

  const offers = hotel?.offers.filter(({ problem }) => !problem) ?? [];
  const chosenId = `room-${params.get('room')}-${params.get('rate')}`;
  const first = offers.find(({ id }) => id === chosenId);
  if (!first) {
    return (
      <PageMessage
        title="This room is not free for these dates"
        action={
          <Link
            className="tq-btn"
            to={hotel ? `${ROUTES.hotel(slug)}?${toStayQuery(stay)}` : ROUTES.hotels}
          >
            {hotel ? 'See all rooms' : 'See all hotels'}
          </Link>
        }
      >
        <p>Please choose another room or other dates.</p>
      </PageMessage>
    );
  }
  return (
    <StayForm
      key={params.toString()}
      hotel={hotel}
      stay={stay}
      offers={offers}
      first={first}
      profile={profile.data}
    />
  );
}
