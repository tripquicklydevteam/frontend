import { useState } from 'react';
import PolicyDialog from '@/components/detail/PolicyDialog';
import { money } from '@/utils/formatCurrency';
import { useBooking } from '../../api/accountQueries';
import { usePayBooking } from '../../hooks/usePayBooking';
import { showDate } from '../../utils/bookings';
import BookingCard from './BookingCard';
import PaymentTable from './PaymentTable';

// summary: the booking from the list, shown until the details are loaded
export default function HolidayBooking({ summary }) {
  const query = useBooking('holiday', summary.id);
  const booking = query.data ?? summary;
  const [showPolicy, setShowPolicy] = useState(false);
  const { payBooking, isPaying } = usePayBooking(booking);

  return (
    <>
      <BookingCard
        booking={booking}
        query={query}
        info={[
          ['Booking ID', booking.id],
          ['Booking Date', showDate(booking.bookedOn)],
          ['Journey Date', showDate(booking.start)],
          ['Guests', booking.guests],
          ['Total Amount', money(booking.total)],
        ]}
        actions={
          <a
            className="policy-link"
            href="#policy"
            role="button"
            onClick={(event) => {
              event.preventDefault();
              setShowPolicy(true);
            }}
          >
            View payment &amp; cancellation policy
          </a>
        }
      >
        {booking.hasDetails && (
          <PaymentTable booking={booking} busy={isPaying} onPay={payBooking} />
        )}
      </BookingCard>

      {showPolicy && <PolicyDialog onClose={() => setShowPolicy(false)} />}
    </>
  );
}
