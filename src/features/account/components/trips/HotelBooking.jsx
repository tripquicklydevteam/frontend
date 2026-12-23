import Icon from '@/components/ui/Icon/Icon';
import { plural } from '@/utils/number';
import { money } from '@/utils/formatCurrency';
import { useBooking } from '../../api/accountQueries';
import { usePayBooking } from '../../hooks/usePayBooking';
import { showDate } from '../../utils/bookings';
import BookingCard from './BookingCard';

// summary: the booking from the list, shown until the details are loaded
export default function HotelBooking({ summary }) {
  const query = useBooking('hotel', summary.id);
  const booking = query.data ?? summary;
  const { payBooking, isPaying } = usePayBooking(booking);

  return (
    <BookingCard
      booking={booking}
      query={query}
      info={[
        ['Booking ID', booking.id],
        ['Check-in', showDate(booking.start)],
        ['Check-out', showDate(booking.end)],
        ['Guests', booking.guests],
        ['Room', booking.rooms],
        [`Amount (${plural(booking.nights, 'night')})`, money(booking.total)],
      ]}
      actions={
        <>
          <span className="policy-link booked-on">
            Booked on {showDate(booking.bookedOn)} &middot; Paid {money(booking.paid)}
          </span>
          {booking.canPay && (
            <button
              type="button"
              className="btn btn-primary"
              disabled={isPaying}
              onClick={() => payBooking()}
            >
              <Icon name="card" />
              Pay {money(booking.payNow)}
            </button>
          )}
        </>
      }
    />
  );
}
