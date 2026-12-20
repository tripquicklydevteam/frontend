import { formatDate, formatDateTime } from '@/utils/date';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatNumber, plural } from '@/utils/number';
import { countNights, guestText } from '../../utils/bookings';
import { InvoiceDetails, InvoiceFoot, InvoiceHead } from './InvoiceParts';

export default function HotelInvoice({ booking }) {
  const { id, amount, rooms, roomType } = booking;
  const cancelled = booking.status === 'cancelled';

  return (
    <>
      <InvoiceHead number={`${id}-1`} date={booking.paidOn} />
      <InvoiceDetails
        rows={[
          ['Booking ID', id],
          ['Hotel', booking.name],
          ['Stay', `${formatDate(booking.checkIn)} - ${formatDate(booking.checkOut)}`],
          ['Guests', guestText(booking.guests)],
          ['Room', `${rooms} × ${roomType}`],
        ]}
      />
      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Paid on</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <b>{roomType}</b>
              <br />
              <small>
                {plural(rooms, 'room')} &times; {plural(countNights(booking), 'night')}
              </small>
            </td>
            <td>
              {formatDateTime(booking.paidOn)}
              <br />
              <small>
                {booking.mode} &middot; {booking.txn}
              </small>
            </td>
            <td>{formatCurrency(amount)}</td>
          </tr>
          <tr className="inv-total">
            <td colSpan={2}>Total paid</td>
            <td>{formatCurrency(amount)}</td>
          </tr>
        </tbody>
      </table>
      <span className={cancelled ? 'inv-stamp part' : 'inv-stamp'}>
        {cancelled ? `CANCELLED - ${formatNumber(amount)} TQ COIN CREDITED` : 'PAID'}
      </span>
      <InvoiceFoot />
    </>
  );
}
