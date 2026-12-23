import { useState } from 'react';
import clsx from 'clsx';
import { Link } from 'react-router-dom';
import ConfirmDialog from '@/components/ui/Dialog/ConfirmDialog';
import Icon from '@/components/ui/Icon/Icon';
import { ROUTES } from '@/constants/routes';
import { toast } from '@/store/toastStore';
import { formatNumber } from '@/utils/number';
import { money } from '@/utils/formatCurrency';
import { accountApi } from '../../api/accountApi';
import { useCancelBooking, useInvoice } from '../../api/accountQueries';
import { bookingBadge, showDate } from '../../utils/bookings';
import Badge from './Badge';

const IMAGES = { holiday: '/images/my-tour.png', hotel: '/images/icon-hotel-bw.png' };

// Card shared by holiday and hotel bookings, with Invoice and Cancel.
// query: the details of the booking. info: [[label, value]], the last one is the amount
export default function BookingCard({ booking, query, info, actions, children }) {
  const { type, id, name, kind, cancelled, hasDetails } = booking;
  const { color, check, text } = bookingBadge(booking);
  const [cost, setCost] = useState(null); // what cancelling costs: opens the question
  const [isAsking, setIsAsking] = useState(false);
  const cancel = useCancelBooking();
  const invoice = useInvoice();

  const download = () =>
    invoice.mutate(booking, {
      onError: (error) => toast(`The invoice was not downloaded. ${error.message}`),
    });

  // The amounts can change every day, so always ask the server first
  const askCancel = async () => {
    setIsAsking(true);
    try {
      const answer = await accountApi.getCancelCost(type, id);
      if (answer.canCancel) setCost(answer);
      else toast('This booking can no longer be cancelled online.');
    } catch (error) {
      toast(error.message);
    }
    setIsAsking(false);
  };

  const cancelNow = async () => {
    try {
      await cancel.mutateAsync({ type, id });
      toast(`Booking ${id} cancelled.`);
      document.getElementById(id)?.focus({ preventScroll: true });
    } catch (error) {
      toast(`The booking was not cancelled. ${error.message}`);
    }
  };

  return (
    <article
      className={clsx('booking-card', cancelled && 'is-cancelled')}
      id={id}
      tabIndex={-1}
    >
      <div className="booking-top">
        <div className="booking-title">
          <img className="booking-thumb is-icon" src={IMAGES[type]} alt="" />
          <div>
            <h3>{name}</h3>
            {kind && <p>{kind}</p>}
          </div>
        </div>
        <Badge color={color} check={check}>
          {text}
        </Badge>
      </div>
      <div className={clsx('booking-info', type === 'hotel' && 'hotel-info')}>
        {info.map(([label, value], i) => (
          <div key={label}>
            <small>{label}</small>
            <strong className={clsx(i === info.length - 1 && 'amount')}>
              {value ?? '...'}
            </strong>
          </div>
        ))}
      </div>
      {children}
      {cancelled && (
        <p className="cancel-note">
          {cancelled.at
            ? `Cancelled on ${showDate(cancelled.at)}.`
            : 'This booking is closed.'}{' '}
          {cancelled.refund > 0 && cancelled.toWallet && (
            <>
              {money(cancelled.refund)} has been credited to your wallet as{' '}
              <Link to={ROUTES.coins}>{formatNumber(cancelled.refund)} TQ Coins</Link>.
            </>
          )}
          {cancelled.refund > 0 &&
            !cancelled.toWallet &&
            `Refund: ${money(cancelled.refund)}.`}
        </p>
      )}
      <div className="booking-actions">
        {!hasDetails && query.isError && (
          <>
            <span className="policy-link booked-on" role="alert">
              The details could not be loaded.
            </span>
            <button
              type="button"
              className="btn btn-outline"
              disabled={query.isFetching}
              onClick={() => query.refetch()}
            >
              Try again
            </button>
          </>
        )}
        {!hasDetails && !query.isError && (
          <span className="policy-link booked-on">Loading details...</span>
        )}
        {hasDetails && (
          <>
            {actions}
            {booking.hasInvoice && (
              <button
                type="button"
                className="btn btn-outline"
                disabled={invoice.isPending}
                onClick={download}
              >
                <Icon name="download" />
                {invoice.isPending ? 'Downloading...' : 'Download Invoice'}
              </button>
            )}
            {booking.canCancel && (
              <button
                type="button"
                className="btn btn-danger-outline"
                disabled={isAsking || cancel.isPending}
                onClick={askCancel}
              >
                <Icon name="x" />
                {cancel.isPending ? 'Cancelling...' : 'Cancel Booking'}
              </button>
            )}
          </>
        )}
      </div>

      {cost && (
        <ConfirmDialog
          icon="alert"
          danger
          title="Are you sure you want to cancel this booking?"
          yes="Yes, cancel"
          no="No, keep it"
          onYes={cancelNow}
          onClose={() => setCost(null)}
        >
          {name}
          <br />
          Booking ID <strong>{id}</strong>
          <br />
          <br />
          You paid <strong>{money(cost.paid)}</strong>. Cancellation charge:{' '}
          <strong>{money(cost.charge)}</strong>.
          <br />
          {cost.refund > 0 ? (
            <>
              <strong>{money(cost.refund)}</strong> will be credited to your wallet as TQ
              Coin.
            </>
          ) : (
            'There is no amount to give back.'
          )}
          {cost.due > 0 && (
            <>
              <br />
              You still have to pay <strong>{money(cost.due)}</strong>.
            </>
          )}
          {cost.policyText && (
            <>
              <br />
              <br />
              <small>{cost.policyText}</small>
            </>
          )}
        </ConfirmDialog>
      )}
    </article>
  );
}
