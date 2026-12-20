import { useState } from 'react';
import { CancellationPolicy, PaymentPolicy } from '@/components/detail/PolicyBox';
import ConfirmDialog from '@/components/ui/Dialog/ConfirmDialog';
import Dialog from '@/components/ui/Dialog/Dialog';
import Icon from '@/components/ui/Icon/Icon';
import { toast } from '@/store/toastStore';
import { formatDate } from '@/utils/date';
import { formatCurrency } from '@/utils/formatCurrency';
import { usePayPart } from '../../api/accountQueries';
import {
  canCancel,
  guestText,
  isFullyPaid,
  paidAmount,
  partAmount,
  PARTS,
} from '../../utils/bookings';
import HolidayInvoice from '../invoice/HolidayInvoice';
import InvoiceDialog from '../invoice/InvoiceDialog';
import Badge from './Badge';
import BookingCard from './BookingCard';
import CancelDialog from './CancelDialog';
import PaymentTable from './PaymentTable';

function HolidayBadge({ booking }) {
  if (booking.status === 'cancelled') return <Badge color="red">Cancelled</Badge>;
  if (booking.status === 'completed') return <Badge color="grey">Trip completed</Badge>;
  return isFullyPaid(booking) ? (
    <Badge color="green" check>
      Fully paid
    </Badge>
  ) : (
    <Badge color="orange">Part paid</Badge>
  );
}

export default function HolidayBooking({ booking }) {
  // { type: 'pay' | 'invoice', part } or { type: 'cancel' | 'policy' }
  const [dialog, setDialog] = useState(null);
  const pay = usePayPart();
  const close = () => setDialog(null);
  const { id, name, total } = booking;

  const payPart = (part) => {
    const text = `${PARTS[part].name} of ${formatCurrency(partAmount(booking, part))}`;
    pay.mutate(
      { id, part },
      {
        onSuccess: () => {
          toast(`${text} received. Your invoice is ready.`);
          document.getElementById(id)?.focus({ preventScroll: true });
        },
        onError: (error) => toast(`Payment failed. ${error.message}`),
      },
    );
  };

  return (
    <>
      <BookingCard
        booking={booking}
        subtitle={`${booking.place} · ${booking.duration}`}
        badge={<HolidayBadge booking={booking} />}
        paid={paidAmount(booking)}
        info={[
          ['Booking ID', id],
          ['Booking Date', formatDate(booking.bookedOn)],
          ['Journey Date', formatDate(booking.journey)],
          ['Guests', guestText(booking.guests)],
          ['Total Amount', formatCurrency(total)],
        ]}
        actions={
          <>
            <a
              className="policy-link"
              href="#policy"
              role="button"
              onClick={(event) => {
                event.preventDefault();
                setDialog({ type: 'policy' });
              }}
            >
              View payment &amp; cancellation policy
            </a>
            {isFullyPaid(booking) && booking.status !== 'cancelled' && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setDialog({ type: 'invoice', part: 'final' })}
              >
                <Icon name="download" />
                Final Invoice
              </button>
            )}
            {canCancel(booking, booking.journey) && (
              <button
                type="button"
                className="btn btn-danger-outline"
                onClick={() => setDialog({ type: 'cancel' })}
              >
                <Icon name="x" />
                Cancel Booking
              </button>
            )}
          </>
        }
      >
        <PaymentTable
          booking={booking}
          busy={pay.isPending}
          onPay={(part) => setDialog({ type: 'pay', part })}
          onInvoice={(part) => setDialog({ type: 'invoice', part })}
        />
      </BookingCard>

      {dialog?.type === 'pay' && (
        <ConfirmDialog
          title={`Pay ${PARTS[dialog.part].name}?`}
          yes={`Pay ${formatCurrency(partAmount(booking, dialog.part))}`}
          no="Not now"
          onYes={() => payPart(dialog.part)}
          onClose={close}
        >
          <strong>{formatCurrency(partAmount(booking, dialog.part))}</strong> for {name}{' '}
          (Booking ID {id}).
          <br />
          You will be taken to the payment page.
        </ConfirmDialog>
      )}
      {dialog?.type === 'invoice' && (
        <InvoiceDialog
          title={`${dialog.part === 'final' ? 'Final' : PARTS[dialog.part].name} Invoice - ${id}`}
          onClose={close}
        >
          <HolidayInvoice booking={booking} part={dialog.part} />
        </InvoiceDialog>
      )}
      {dialog?.type === 'cancel' && (
        <CancelDialog
          type="holiday"
          booking={booking}
          paid={paidAmount(booking)}
          label={`${name} - journey on ${formatDate(booking.journey)}`}
          onClose={close}
        />
      )}
      {dialog?.type === 'policy' && (
        <Dialog
          className="acc-dialog policy-dialog"
          aria-label="Payment and cancellation policy"
          onClose={close}
        >
          <PaymentPolicy />
          <CancellationPolicy />
          <div className="dialog-actions">
            <button type="button" className="btn btn-primary" onClick={close}>
              Close
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}
