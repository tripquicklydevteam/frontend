import Icon from '@/components/ui/Icon/Icon';
import { money } from '@/utils/formatCurrency';
import { showDate } from '../../utils/bookings';
import Badge from './Badge';

const BADGES = {
  due: ['orange', 'Due'],
  overdue: ['red', 'Overdue'],
  upcoming: ['grey', 'Upcoming'],
};

// Instalments of a holiday booking. The next payment can cover more than one of them.
export default function PaymentTable({ booking, busy, onPay }) {
  const { total, paid, balance, parts, payNow, canPay, cancelled } = booking;
  const percent = total > 0 ? Math.min(100, Math.round((paid / total) * 100)) : 100;

  const renderStatus = ({ state, dueDate }) => {
    if (state === 'paid') {
      return (
        <Badge color="green" check>
          Paid
        </Badge>
      );
    }
    if (cancelled) return <Badge color="grey">Not paid</Badge>;
    const [color, text] = BADGES[state];
    return (
      <>
        <Badge color={color}>{text}</Badge>
        {dueDate && <small>Pay by {showDate(dueDate)}</small>}
      </>
    );
  };

  return (
    <div className="pay-block">
      <div className="pay-head">
        <h4>Part Payments</h4>
        <div className="pay-progress">
          <div className="pay-progress-text">
            <span>
              Paid <strong>{money(paid)}</strong> of {money(total)}
            </span>
            <span>{percent}%</span>
          </div>
          <div
            className="pay-bar"
            role="progressbar"
            aria-label="Amount paid"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <span style={{ width: `${percent}%` }} />
          </div>
        </div>
      </div>
      <table className="pay-table">
        <thead>
          <tr>
            <th>Payment</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Pay</th>
          </tr>
        </thead>
        <tbody>
          {parts.map((part) => (
            <tr key={part.no}>
              <td className="pay-name">{part.label}</td>
              <td className="pay-amt">{money(part.amount)}</td>
              <td className="pay-when">{renderStatus(part)}</td>
              <td>
                {part.isNext && canPay && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={busy}
                    onClick={() => onPay('due')}
                  >
                    <Icon name="card" />
                    Pay {money(payNow)}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {canPay && payNow < balance && (
        <p className="pay-full">
          Want to pay everything now?{' '}
          <button type="button" disabled={busy} onClick={() => onPay('full')}>
            Pay full balance {money(balance)}
          </button>
        </p>
      )}
    </div>
  );
}
