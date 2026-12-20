import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Dialog from '@/components/ui/Dialog/Dialog';
import { useAuthStore } from '@/store/authStore';
import { useLoginModal } from '@/store/loginModalStore';
import OtpStep from './OtpStep';
import PhoneStep from './PhoneStep';

// Login popup: mobile number -> 4-digit OTP. Open it with useLoginModal().open()
export default function LoginModal() {
  const isOpen = useLoginModal((state) => state.isOpen);
  return isOpen ? <LoginDialog /> : null;
}

function LoginDialog() {
  const navigate = useNavigate();
  const { referral, redirectTo, close } = useLoginModal();
  const setUser = useAuthStore((state) => state.setUser);
  const [step, setStep] = useState('phone');
  const [details, setDetails] = useState({ phone: '', referralCode: referral });

  const onVerified = (user) => {
    setUser(user);
    close();
    if (redirectTo) navigate(redirectTo);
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
