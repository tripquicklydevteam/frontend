import clsx from 'clsx';
import { money } from '@/utils/formatCurrency';
import { plural } from '@/utils/number';

// All amounts come from the server's quote
export default function StayPrice({ quote, isUpdating, coins }) {
  const { rooms, stayPackages = [], totals, taxes, nights, payNow, payAtHotel } = quote;
  return (
    <div className={clsx('book-price', isUpdating && 'is-updating')} aria-live="polite">
      <dl>
        {rooms.map((room, i) => (
          <div key={i}>
            <dt>
              Room {i + 1} &times; {plural(nights, 'night')}
              <small>
                {room.roomType}, {plural(room.adults, 'adult')}
                {room.children > 0 && `, ${plural(room.children, 'child', 'children')}`}
              </small>
            </dt>
            <dd>{money(room.subtotal)}</dd>
          </div>
        ))}
        {stayPackages.map((extra) => (
          <div key={extra.key}>
            <dt>{extra.name}</dt>
            <dd>{money(extra.amountBeforeTax ?? extra.amount)}</dd>
          </div>
        ))}
        {totals.discount > 0 && (
          <div className="less">
            <dt>Discount</dt>
            <dd>&minus;{money(totals.discount)}</dd>
          </div>
        )}
        {taxes.map(({ label, amount }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{money(amount)}</dd>
          </div>
        ))}
        <div className="total">
          <dt>Total</dt>
          <dd>{money(totals.total)}</dd>
        </div>
      </dl>
      <ol className="book-plan">
        {payNow > 0 && (
          <li className="now">
            <span>Pay now</span>
            <strong>{money(payNow)}</strong>
          </li>
        )}
        {payAtHotel > 0 && (
          <li>
            <span>Pay at the property</span>
            <strong>{money(payAtHotel)}</strong>
          </li>
        )}
      </ol>
      {coins > 0 && (
        <p className="book-coins-note">
          Up to {money(coins)} is paid with your TQ Coins. You will see the final amount
          after booking.
        </p>
      )}
    </div>
  );
}
