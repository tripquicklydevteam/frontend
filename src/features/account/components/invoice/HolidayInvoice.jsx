import { formatDate, formatDateTime } from '@/utils/date';
import { formatCurrency } from '@/utils/formatCurrency';
import { guestText, paidAmount, partAmount, PARTS } from '../../utils/bookings';
import { InvoiceDetails, InvoiceFoot, InvoiceHead } from './InvoiceParts';

// part: 0 - 3 for one payment, or "final" for all payments
export default function HolidayInvoice({ booking, part }) {
  const { id, total, payments } = booking;
  const isFinal = part === 'final';
  const last = isFinal ? PARTS.length - 1 : part;
  const listed = isFinal ? PARTS.map((_, i) => i) : [part];
  const paidNow = listed.reduce((sum, i) => sum + partAmount(booking, i), 0);
  const paidTillNow = paidAmount(booking, last);
  const balance = total - paidTillNow;

  return (
    <>
      <InvoiceHead
        number={`${id}-${isFinal ? 'F' : part + 1}`}
        date={payments[last].paidOn}
      />
      <InvoiceDetails
        rows={[
          ['Booking ID', id],
          ['Package', booking.name],
          ['Booking date', formatDate(booking.bookedOn)],
          ['Journey date', formatDate(booking.journey)],
          ['Guests', guestText(booking.guests)],
        ]}
      />
      <table>
        <thead>
          <tr>
            <th>Payment</th>
            <th>Paid on</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {listed.map((i) => (
            <tr key={i}>
              <td>
                <b>{PARTS[i].name}</b>
                <br />
                <small>{PARTS[i].note}</small>
              </td>
              <td>
                {formatDateTime(payments[i].paidOn)}
                <br />
                <small>
                  {payments[i].mode} &middot; {payments[i].txn}
                </small>
              </td>
              <td>{formatCurrency(partAmount(booking, i))}</td>
            </tr>
          ))}
          {!isFinal && (
            <tr>
              <td colSpan={2}>Paid till now (incl. this payment)</td>
              <td>{formatCurrency(paidTillNow)}</td>
            </tr>
          )}
          <tr className="inv-total">
            <td colSpan={2}>{isFinal ? 'Total paid' : 'This payment'}</td>
            <td>{formatCurrency(paidNow)}</td>
          </tr>
          {balance > 0 && (
            <tr className="inv-due">
              <td colSpan={2}>Balance due</td>
              <td>{formatCurrency(balance)}</td>
            </tr>
          )}
          <tr>
            <td colSpan={2}>Package total</td>
            <td>{formatCurrency(total)}</td>
          </tr>
        </tbody>
      </table>
      <span className={balance > 0 ? 'inv-stamp part' : 'inv-stamp'}>
        {balance > 0 ? 'PART PAID' : 'FULLY PAID'}
      </span>
      <InvoiceFoot />
    </>
  );
}
