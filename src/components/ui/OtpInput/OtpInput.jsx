import { useEffect, useRef } from 'react';
import clsx from 'clsx';

// Four boxes. value: array of 4 digits. Typing, paste and SMS autofill all work.
export default function OtpInput({ value, onChange, error }) {
  const inputs = useRef([]);
  const focus = (i) => inputs.current[i]?.focus();

  useEffect(() => {
    focus(0);
  }, []);

  // After a failed submit go to the first empty box
  useEffect(() => {
    if (error) focus(Math.max(0, value.indexOf('')));
    // only when a new error arrives
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error]);

  const fillFrom = (index, digits) => {
    const next = [...value];
    digits
      .slice(0, 4 - index)
      .split('')
      .forEach((digit, i) => {
        next[index + i] = digit;
      });
    onChange(next);
    focus(next.every(Boolean) ? 3 : Math.min(index + digits.length, 3));
  };

  const setOne = (index, digit) =>
    onChange(value.map((d, i) => (i === index ? digit : d)));

  const onKeyDown = (event, index) => {
    if (event.key === 'Backspace' && !value[index] && index > 0) {
      event.preventDefault();
      setOne(index - 1, '');
      focus(index - 1);
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      focus(index - 1);
    } else if (event.key === 'ArrowRight' && index < 3) {
      event.preventDefault();
      focus(index + 1);
    }
  };

  return (
    <div className="otp-boxes" role="group" aria-label="4-digit OTP">
      {value.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            inputs.current[i] = el;
          }}
          type="text"
          className={clsx(
            'otp-input',
            error && (error === 'wrong' || !digit) && 'is-error',
          )}
          inputMode="numeric"
          pattern="[0-9]"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={`OTP digit ${i + 1} of 4`}
          value={digit}
          onFocus={(event) => event.target.select()}
          onKeyDown={(event) => onKeyDown(event, i)}
          onChange={(event) => {
            let digits = event.target.value.replace(/\D/g, '');
            // typing in a filled box gives 2 characters: keep the new one
            if (digit && digits.length === 2) digits = digits.replace(digit, '');
            if (digits) fillFrom(i, digits);
            else setOne(i, '');
          }}
          onPaste={(event) => {
            const digits = event.clipboardData.getData('text').replace(/\D/g, '');
            if (!digits) return;
            event.preventDefault();
            fillFrom(i, digits.slice(0, 4));
          }}
        />
      ))}
    </div>
  );
}
