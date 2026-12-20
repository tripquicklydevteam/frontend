import Icon from '@/components/ui/Icon/Icon';
import { formatDate, formatDateTime } from '@/utils/date';
import { formatCurrency } from '@/utils/formatCurrency';
import {
  isPast,
  nextPart,
  paidAmount,
  partAmount,
  partDueDate,
  PARTS,
} from '../../utils/bookings';
import Badge from './Badge';

// Part payments of a holiday booking. The parts are paid in order.
export default function PaymentTable({ booking, busy, onPay, onInvoice }) {
  const { total, payments, status } = booking;
  const paid = paidAmount(booking);
  const percent = Math.round((paid / total) * 100);
  const next = nextPart(booking);

  const renderStatus = ({ paidOn }, i) => {
    if (paidOn) {
      return (
        <>
          <Badge color="green" check>
            Paid
          </Badge>
          <small>{formatDateTime(paidOn)}</small>
        </>
      );
    }
    if (status !== 'confirmed') return <Badge color="grey">Not paid</Badge>;
    const due = partDueDate(booking, i);
    const overdue = isPast(due);
    return (
      <>
        {i === next ? (
          <Badge color={overdue ? 'red' : 'orange'}>{overdue ? 'Overdue' : 'Due'}</Badge>
        ) : (
          <Badge color="grey">Upcoming</Badge>
        )}
        <small>Pay by {formatDate(due)}</small>
      </>
    );
  };

  const renderAction = ({ paidOn }, i) => {
    if (paidOn) {
      return (
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => onInvoice(i)}
        >
          <Icon name="download" />
          Download Invoice
        </button>
      );
    }
    if (status !== 'confirmed') return null;
    const amount = formatCurrency(partAmount(booking, i));
    return i === next ? (
      <button
        type="button"
        className="btn btn-primary btn-sm"
        disabled={busy}
        onClick={() => onPay(i)}
      >
        <Icon name="card" />
        Pay {amount}
      </button>
    ) : (
      <button
        type="button"
        className="btn btn-sm"
        disabled
        title={`Pay the ${PARTS[next].name} first`}
      >
        <Icon name="lock" />
        Pay {amount}
      </button>
    );
  };

  return (
    <div className="pay-block">
      <div className="pay-head">
        <h4>Part Payments</h4>
        <div className="pay-progress">
          <div className="pay-progress-text">
            <span>
              Paid <strong>{formatCurrency(paid)}</strong> of {formatCurrency(total)}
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
            <th>Paid via</th>
            <th>Invoice / Pay</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment, i) => (
            <tr key={PARTS[i].name}>
              <td className="pay-name">
                {PARTS[i].name}
                <small>
                  {PARTS[i].note} ({PARTS[i].share * 100}%)
                </small>
              </td>
              <td className="pay-amt">{formatCurrency(partAmount(booking, i))}</td>
              <td className="pay-when">{renderStatus(payment, i)}</td>
              <td>{payment.txn && <span className="pay-via">{payment.mode}</span>}</td>
              <td>{renderAction(payment, i)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
