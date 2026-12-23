import { useState } from 'react';

export default function CouponBox({ coupons, disabled, onAdd, onRemove }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  const run = async (task) => {
    setIsBusy(true);
    setError('');
    try {
      await task();
      setCode('');
    } catch (problem) {
      setError(problem.message);
    }
    setIsBusy(false);
  };
  const add = () => code.trim() && run(() => onAdd(code.trim()));

  return (
    <div className="book-coupon">
      {coupons.map((coupon) => (
        <p key={coupon.code} className="book-coupon-on">
          <span>
            Coupon <strong>{coupon.code.toUpperCase()}</strong> applied
          </span>
          <button
            type="button"
            disabled={isBusy || disabled}
            onClick={() => run(() => onRemove(coupon.code))}
          >
            Remove
          </button>
        </p>
      ))}
      {coupons.length === 0 && (
        <div className="book-coupon-row">
          <input
            type="text"
            aria-label="Coupon code"
            placeholder="Coupon code"
            autoCapitalize="characters"
            autoComplete="off"
            maxLength={40}
            value={code}
            onChange={(event) => {
              setCode(event.target.value);
              setError('');
            }}
            onKeyDown={(event) => {
              if (event.key !== 'Enter') return;
              event.preventDefault(); // Enter must not send the booking
              if (!isBusy && !disabled) add();
            }}
          />
          <button
            type="button"
            className="btn btn-outline"
            disabled={isBusy || disabled || !code.trim()}
            onClick={add}
          >
            Apply
          </button>
        </div>
      )}
      <p className="field-error" role="alert">
        {error}
      </p>
    </div>
  );
}
