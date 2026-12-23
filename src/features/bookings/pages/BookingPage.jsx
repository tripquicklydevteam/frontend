import { Link, useParams } from 'react-router-dom';
import PageMessage from '@/components/common/PageMessage';
import { ROUTES } from '@/constants/routes';
import { LoadState, useProfile } from '@/features/account';
import { usePackageDetails } from '@/features/packages';
import { usePage } from '@/hooks/usePage';
import { useStoreSettings } from '../api/bookingQueries';
import BookingForm from '../components/BookingForm';
import { getBookingDates } from '../utils/booking';

export default function BookingPage() {
  const { slug } = useParams();
  const details = usePackageDetails(slug);
  const settings = useStoreSettings();
  const profile = useProfile();
  const item = details.data?.data;

  usePage({
    bodyClass: 'inner-page account-page book-page',
    title: `Book ${item?.title ?? 'Holiday Package'} | Trip Quickly`,
  });

  // The first one that is not ready shows its loading text or error
  const waiting = [details, settings, profile].find(({ data }) => !data);
  if (waiting) {
    return (
      <main className="book-wrap is-message">
        <LoadState query={waiting}>{() => null}</LoadState>
      </main>
    );
  }

  const dates = getBookingDates(item);
  if (dates.length === 0) {
    return (
      <PageMessage
        title="This tour can't be booked online right now"
        action={
          <Link className="tq-btn" to={ROUTES.enquiryFor(item.title)}>
            Send an enquiry
          </Link>
        }
      >
        <p>Send us an enquiry and our travel expert will help you.</p>
      </PageMessage>
    );
  }
  return (
    <BookingForm
      key={item.slug}
      item={item}
      dates={dates}
      settings={settings.data}
      profile={profile.data}
    />
  );
}
