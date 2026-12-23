import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Dialog from '@/components/ui/Dialog/Dialog';
import { useAuthStore } from '@/store/authStore';
import { useLoginModal } from '@/store/loginModalStore';
import { toast } from '@/store/toastStore';
import { authApi } from '../api/authApi';
import OtpStep from './OtpStep';
import PhoneStep from './PhoneStep';

// Login popup: mobile number -> OTP from the SMS. Open it with useLoginModal().open()
export default function LoginModal() {
  const isOpen = useLoginModal((state) => state.isOpen);
  return isOpen ? <LoginDialog /> : null;
}

function LoginDialog() {
  const navigate = useNavigate();
  const { referral, redirectTo, close } = useLoginModal();
  const setSession = useAuthStore((state) => state.setSession);
  const [step, setStep] = useState('phone');
  const [details, setDetails] = useState({ phone: '', referralCode: referral });

  const onVerified = (session) => {
    setSession(session);
    close();
    if (redirectTo) navigate(redirectTo);
    // the login is done, a refused code (e.g. not a new customer) only gives a message
    if (details.referralCode) {
      authApi.applyReferral(details.referralCode).then(
        () => toast('Referral code added.'),
        (error) => toast(`Referral code not added. ${error.message}`),
      );
    }
  };

  return (
    <Dialog className="login-modal" aria-labelledby="login-title" onClose={close}>
      <button type="button" className="login-close" aria-label="Close" onClick={close} />
      <div className="login-head">
        <img src="/images/logo.png" alt="" className="login-logo" />
      </div>
      {step === 'phone' ? (
        <PhoneStep
          initial={details}
          onSent={(sent) => {
            if (sent.session) {
              onVerified(sent.session);
              return;
            }
            setDetails(sent);
            setStep('otp');
          }}
        />
      ) : (
        <OtpStep {...details} onBack={() => setStep('phone')} onVerified={onVerified} />
      )}
    </Dialog>
  );
}
