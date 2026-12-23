import clsx from 'clsx';
import { formatDate } from '@/utils/date';
import { money } from '@/utils/formatCurrency';
import { plural } from '@/utils/number';

// All amounts come from the server's cart
export default function PriceSummary({ cart, isUpdating, coins, payInFull }) {
  const { items, totals, paymentPlan: plan, taxLabel, tcsLabel } = cart;
  const [line] = items;
  const showPlan = plan?.length > 1 && !payInFull;

  return (
    <div className={clsx('book-price', isUpdating && 'is-updating')} aria-live="polite">
      <dl>
        <div>
          <dt>
            {money(line.unitPrice)} &times; {plural(line.quantity, 'person', 'persons')}
          </dt>
          <dd>{money(line.subtotal)}</dd>
        </div>
        {totals.discountInclTax > 0 && (
          <div className="less">
            <dt>Discount</dt>
            <dd>&minus;{money(totals.discountInclTax)}</dd>
          </div>
        )}
        {totals.tcs > 0 && (
          <div>
            <dt>{tcsLabel}</dt>
            <dd>{money(totals.tcs)}</dd>
          </div>
        )}
        <div className="total">
          <dt>
            Total
            {totals.taxIncluded > 0 && (
              <small>
                Includes {taxLabel} {money(totals.taxIncluded)}
              </small>
            )}
          </dt>
          <dd>{money(totals.total)}</dd>
        </div>
      </dl>
      {showPlan && (
        <ol className="book-plan">
          {plan.map(({ no, label, dueDate, amount }, i) => (
            <li key={no} className={clsx(i === 0 && 'now')}>
              <span>
                {label}
                <small>{i === 0 ? 'Now' : `By ${formatDate(dueDate)}`}</small>
              </span>
              <strong>{money(amount)}</strong>
            </li>
          ))}
        </ol>
      )}
      {coins > 0 && (
        <p className="book-coins-note">
          Up to {money(coins)} is paid with your TQ Coins. You will see the final amount
          before you pay.
        </p>
      )}
    </div>
  );
}
