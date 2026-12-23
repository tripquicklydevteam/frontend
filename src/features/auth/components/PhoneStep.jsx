import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { ROUTES } from '@/constants/routes';
import { useLoginModal } from '@/store/loginModalStore';
import { cleanPhone, isValidPhone } from '@/utils/phone';
import { authApi } from '../api/authApi';
import { cleanReferral, REFERRAL_LENGTH } from '../constants';

// Step 1: mobile number + optional referral code
export default function PhoneStep({ initial, onSent }) {
  const close = useLoginModal((state) => state.close);
  const phoneRef = useRef(null);
  const referralRef = useRef(null);
  const [phone, setPhone] = useState(initial.phone);
  const [hasReferral, setHasReferral] = useState(Boolean(initial.referralCode));
  const [referral, setReferral] = useState(initial.referralCode);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  useEffect(() => {
    phoneRef.current.focus();
  }, []);

  const toggleReferral = (event) => {
    const { checked } = event.target;
    setHasReferral(checked);
    setReferral('');
    setErrors({});
    if (checked) setTimeout(() => referralRef.current?.focus());
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!isValidPhone(phone)) {
      setErrors({ phone: 'Please enter a valid 10-digit mobile number.' });
      phoneRef.current.focus();
      return;
    }
    if (hasReferral && referral.length !== REFERRAL_LENGTH) {
      setErrors({
        referral: referral
          ? `Referral code must be ${REFERRAL_LENGTH} letters or numbers.`
          : 'Please enter your referral code, or untick the box.',
      });
      referralRef.current.focus();
      return;
    }
    const details = { phone, referralCode: hasReferral ? referral : '' };
    setSending(true);
    try {
      onSent({ ...details, ...(await authApi.sendOtp(details)) });
    } catch (error) {
      const isReferral = error.response?.data?.error?.details?.errors?.referralCode;
      setErrors({ [isReferral ? 'referral' : 'phone']: error.message });
      setSending(false);
    }
  };

  return (
    <form className="login-step step-phone" noValidate onSubmit={onSubmit}>
      <h2 id="login-title">Login or Create Account</h2>
      <p className="login-sub">
        Enter your mobile number. We will send you an OTP by SMS.
      </p>
      <label htmlFor="login-phone" className="login-label">
        Mobile Number
      </label>
      <div className="login-phone-wrap">
        <span className="login-code">+91</span>
        {/* no maxLength: a pasted "+91 98765 43210" must fit before it is cleaned */}
        <input
          type="tel"
          id="login-phone"
          ref={phoneRef}
          placeholder="10-digit mobile number"
          inputMode="numeric"
          autoComplete="tel-national"
          value={phone}
          onChange={(event) => {
            setPhone(cleanPhone(event.target.value));
            setErrors({});
          }}
        />
      </div>
      <p className="login-error" role="alert">
        {errors.phone}
      </p>

      <div className="login-referral">
        <label className="referral-check">
          <input
            type="checkbox"
            checked={hasReferral}
            aria-controls="login-referral-box"
            aria-expanded={hasReferral}
            onChange={toggleReferral}
          />
          <span>I have a referral code</span>
        </label>
        {hasReferral && (
          <div className="referral-box" id="login-referral-box">
            <label htmlFor="login-referral" className="sr-only">
              Referral code
            </label>
            <input
              type="text"
              id="login-referral"
              ref={referralRef}
              className={clsx(errors.referral && 'is-error')}
              placeholder="8-character referral code"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              value={referral}
              onChange={(event) => {
                setReferral(cleanReferral(event.target.value));
                setErrors({});
              }}
            />
            <p className="referral-error" role="alert">
              {errors.referral}
            </p>
          </div>
        )}
      </div>

      <button
        type="submit"
        className={clsx('login-submit', sending && 'is-busy')}
        disabled={sending}
      >
        {sending ? 'Sending OTP...' : 'Continue'}
      </button>
      <p className="login-terms">
        By logging in, we understand that you agree to TripQuickly&apos;s{' '}
        <Link to={ROUTES.privacyPolicy} onClick={close}>
          Privacy Policy
        </Link>{' '}
        and{' '}
        <Link to={ROUTES.terms} onClick={close}>
          T&amp;Cs
        </Link>
        .
      </p>
    </form>
  );
}
