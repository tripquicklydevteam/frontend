import { useEffect, useState } from 'react';
import clsx from 'clsx';
import Icon from '@/components/ui/Icon/Icon';
import { emptyOtp } from '@/components/ui/OtpInput/emptyOtp';
import OtpInput from '@/components/ui/OtpInput/OtpInput';
import { useCountdown } from '@/hooks/useCountdown';
import { toast } from '@/store/toastStore';
import Dialog from './Dialog';

const RESEND_SECONDS = 30;

// 4-digit OTP popup. The first OTP is already sent when it opens.
// onResend() sends again, onVerify(otp) throws an error when the OTP is wrong.
export default function OtpDialog({
  title,
  children,
  yes = 'Verify',
  danger,
  onResend,
  onVerify,
  onClose,
}) {
  const [otp, setOtp] = useState(() => emptyOtp());
  const [error, setError] = useState(null);
  const [checking, setChecking] = useState(false);
  const [left, startTimer] = useCountdown();
  useEffect(() => startTimer(RESEND_SECONDS), [startTimer]);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (otp.includes('')) {
      setError({ type: 'empty', text: 'Please enter the 4-digit OTP.' });
      return;
    }
    setChecking(true);
    try {
      await onVerify(otp.join(''));
    } catch (failure) {
      setError({
        type: 'wrong',
        text: failure.message || 'Wrong OTP. Please try again.',
      });
      setChecking(false);
    }
  };

  const resend = async () => {
    try {
      await onResend();
      setOtp(emptyOtp());
      setError(null);
      startTimer(RESEND_SECONDS);
      toast('A new OTP has been sent.');
    } catch (failure) {
      setError({ type: 'wrong', text: failure.message });
    }
  };

  return (
    <Dialog
      className={clsx('acc-dialog', danger && 'is-danger')}
      aria-labelledby="otp-title"
      onClose={onClose}
    >
      <div className="dialog-icon">
        <Icon name="lock" />
      </div>
      <h2 id="otp-title">{title}</h2>
      <p className="dialog-text">{children}</p>
      <form noValidate onSubmit={onSubmit}>
        <OtpInput
          value={otp}
          error={error?.type}
          onChange={(value) => {
            setOtp(value);
            setError(null);
          }}
        />
        <p className="dialog-error" role="alert">
          {error?.text}
        </p>
        <div className="dialog-actions">
          <button type="button" className="btn btn-outline dlg-no" onClick={onClose}>
            Cancel
          </button>
          <button
            type="submit"
            className={clsx('btn', danger ? 'btn-danger' : 'btn-primary', 'dlg-yes')}
            disabled={checking}
          >
            {checking ? 'Verifying...' : yes}
          </button>
        </div>
        <p className="otp-resend">
          Didn&apos;t get the OTP?{' '}
          <button
            type="button"
            className="otp-resend-btn"
            disabled={left > 0}
            onClick={resend}
          >
            Resend OTP
          </button>{' '}
          <span className="otp-timer">{left > 0 && `in ${left}s`}</span>
        </p>
      </form>
    </Dialog>
  );
}
