import clsx from 'clsx';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { formatDateTime } from '@/utils/date';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatNumber } from '@/utils/number';

// Card frame shared by holiday and hotel bookings. info: [[label, value]], paid: amount to credit back
export default function BookingCard({
  booking,
  subtitle,
  badge,
  info,
  infoClassName,
  paid,
  actions,
  children,
}) {
  const cancelled = booking.status === 'cancelled';
  return (
    <article
      className={clsx('booking-card', cancelled && 'is-cancelled')}
      id={booking.id}
      tabIndex={-1}
    >
      <div className="booking-top">
        <div className="booking-title">
          <img className="booking-thumb" src={booking.image} alt="" />
          <div>
            <h3>{booking.name}</h3>
            <p>{subtitle}</p>
          </div>
        </div>
        {badge}
      </div>
      <div className={clsx('booking-info', infoClassName)}>
        {info.map(([label, value], i) => (
          <div key={label}>
            <small>{label}</small>
            {/* the last one is always the amount */}
            <strong className={clsx(i === info.length - 1 && 'amount')}>{value}</strong>
          </div>
        ))}
      </div>
      {children}
      {cancelled && (
        <p className="cancel-note">
          Cancelled on {formatDateTime(booking.cancelledOn)}. {formatCurrency(paid)} has
          been credited to your wallet as{' '}
          <Link to={ROUTES.coins}>{formatNumber(paid)} TQ Coins</Link>.
        </p>
      )}
      <div className="booking-actions">{actions}</div>
    </article>
  );
}
