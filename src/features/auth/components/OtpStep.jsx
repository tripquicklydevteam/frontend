import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { emptyOtp } from '@/components/ui/OtpInput/emptyOtp';
import OtpInput from '@/components/ui/OtpInput/OtpInput';
import { useCountdown } from '@/hooks/useCountdown';
import { formatPhone } from '@/utils/phone';
import { authApi } from '../api/authApi';

// Step 2: the OTP from the SMS. codeLength and resendIn (seconds) come from the API.
export default function OtpStep({ phone, codeLength, resendIn, onBack, onVerified }) {
  const [otp, setOtp] = useState(() => emptyOtp(codeLength));
  const [error, setError] = useState(null); // { type: 'empty' | 'wrong', text }
  const [info, setInfo] = useState('');
  const [checking, setChecking] = useState(false);
  const [left, startTimer] = useCountdown();

  useEffect(() => startTimer(resendIn), [startTimer, resendIn]);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (otp.includes('')) {
      setError({ type: 'empty', text: `Please enter the ${codeLength}-digit OTP.` });
      return;
    }
    setChecking(true);
    try {
      onVerified(await authApi.verifyOtp({ phone, otp: otp.join('') }));
    } catch (failure) {
      setError({ type: 'wrong', text: failure.message });
      setChecking(false);
    }
  };

  const onResend = async () => {
    try {
      await authApi.sendOtp({ phone });
      setOtp(emptyOtp(codeLength));
      setError(null);
      setInfo(`A new OTP has been sent to ${formatPhone(phone)}.`);
      startTimer(resendIn);
    } catch (failure) {
      setError({ type: 'wrong', text: failure.message });
    }
  };

  return (
    <form className="login-step step-otp" noValidate onSubmit={onSubmit}>
      <button type="button" className="login-back" onClick={onBack}>
        Back
      </button>
      <h2 id="login-title">Verify OTP</h2>
      <p className="login-sub">
        Enter the {codeLength}-digit OTP sent to{' '}
        <strong className="otp-phone">{formatPhone(phone)}</strong>{' '}
        <button type="button" className="otp-edit" onClick={onBack}>
          Edit
        </button>
      </p>
      <OtpInput
        value={otp}
        error={error?.type}
        onChange={(value) => {
          setOtp(value);
          setError(null);
        }}
      />
      <p className="login-error" role="alert">
        {error?.text}
      </p>
      <p className="login-info" role="status">
        {info}
      </p>
      <button
        type="submit"
        className={clsx('login-submit', checking && 'is-busy')}
        disabled={checking}
      >
        {checking ? 'Verifying...' : 'Verify & Continue'}
      </button>
      <p className="otp-resend">
        Didn&apos;t get the OTP?{' '}
        <button
          type="button"
          className="otp-resend-btn"
          disabled={left > 0}
          onClick={onResend}
        >
          Resend OTP
        </button>{' '}
        <span className="otp-timer">{left > 0 && `in ${left}s`}</span>
      </p>
    </form>
  );
}
