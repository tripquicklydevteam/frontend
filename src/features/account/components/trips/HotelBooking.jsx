import { useState } from 'react';
import Icon from '@/components/ui/Icon/Icon';
import { formatDate } from '@/utils/date';
import { formatCurrency } from '@/utils/formatCurrency';
import { plural } from '@/utils/number';
import { canCancel, countNights, guestText, isPast } from '../../utils/bookings';
import HotelInvoice from '../invoice/HotelInvoice';
import InvoiceDialog from '../invoice/InvoiceDialog';
import Badge from './Badge';
import BookingCard from './BookingCard';
import CancelDialog from './CancelDialog';

function HotelBadge({ booking }) {
  if (booking.status === 'cancelled') return <Badge color="red">Cancelled</Badge>;
  if (isPast(booking.checkOut)) return <Badge color="grey">Stay completed</Badge>;
  return (
    <Badge color="green" check>
      Confirmed
    </Badge>
  );
}

export default function HotelBooking({ booking }) {
  const [dialog, setDialog] = useState(null); // 'invoice' | 'cancel'
  const close = () => setDialog(null);
  const { id, name, checkIn, checkOut, amount } = booking;

  return (
    <>
      <BookingCard
        booking={booking}
        subtitle={booking.place}
        badge={<HotelBadge booking={booking} />}
        paid={amount}
        infoClassName="hotel-info"
        info={[
          ['Booking ID', id],
          ['Check-in', formatDate(checkIn)],
          ['Check-out', formatDate(checkOut)],
          ['Guests', guestText(booking.guests)],
          ['Room', `${booking.rooms} × ${booking.roomType}`],
          [`Amount (${plural(countNights(booking), 'night')})`, formatCurrency(amount)],
        ]}
        actions={
          <>
            <span className="policy-link booked-on">
              Booked on {formatDate(booking.bookedOn)}
            </span>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setDialog('invoice')}
            >
              <Icon name="download" />
              Invoice
            </button>
            {canCancel(booking, checkIn) && (
              <button
                type="button"
                className="btn btn-danger-outline"
                onClick={() => setDialog('cancel')}
              >
                <Icon name="x" />
                Cancel Booking
              </button>
            )}
          </>
        }
      />
      {dialog === 'invoice' && (
        <InvoiceDialog title={`Invoice - ${id}`} onClose={close}>
          <HotelInvoice booking={booking} />
        </InvoiceDialog>
      )}
      {dialog === 'cancel' && (
        <CancelDialog
          type="hotel"
          booking={booking}
          paid={amount}
          label={`${name} - ${formatDate(checkIn)} to ${formatDate(checkOut)}`}
          onClose={close}
        />
      )}
    </>
  );
}
