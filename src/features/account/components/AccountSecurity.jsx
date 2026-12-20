import { useState } from 'react';
import ConfirmDialog from '@/components/ui/Dialog/ConfirmDialog';
import OtpDialog from '@/components/ui/Dialog/OtpDialog';
import Icon from '@/components/ui/Icon/Icon';
import { authApi, useLogout } from '@/features/auth';
import { useAuthStore } from '@/store/authStore';
import { toast } from '@/store/toastStore';
import { formatNumber } from '@/utils/number';
import { formatPhone } from '@/utils/phone';
import { accountApi } from '../api/accountApi';
import { useWallet } from '../api/accountQueries';

// Log out from all devices, and delete account: confirm -> OTP -> deleted
export default function AccountSecurity() {
  const phone = useAuthStore((state) => state.user?.phone);
  const { data: wallet } = useWallet();
  const logout = useLogout();
  const [dialog, setDialog] = useState(null); // 'logout' | 'delete' | 'otp'
  const close = () => setDialog(null);

  const logoutAll = async () => {
    try {
      await authApi.logoutAllDevices();
      toast('Logged out from all devices.');
      logout();
    } catch (error) {
      toast(error.message);
    }
  };

  const askOtp = async () => {
    try {
      await accountApi.sendDeleteOtp();
      setDialog('otp');
    } catch (error) {
      toast(error.message);
    }
  };

  const deleteAccount = async (otp) => {
    await accountApi.deleteAccount(phone, otp);
    toast('Your account has been deleted.');
    logout();
  };

  return (
    <section className="acc-card" aria-labelledby="sec-title">
      <h2 id="sec-title">
        <Icon name="shield" />
        Account Security
      </h2>

      <div className="security-row">
        <div>
          <h3>
            <Icon name="devices" />
            Log out from all devices
          </h3>
          <p>
            Log out of your Trip Quickly account on every phone, tablet and computer,
            including this one.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => setDialog('logout')}
        >
          <Icon name="devices" />
          Log out from all devices
        </button>
      </div>

      <div className="security-row danger">
        <div>
          <h3>
            <Icon name="trash" />
            Delete account
          </h3>
          <p>
            Permanently delete your account, trip history and TQ Coin balance. This
            can&apos;t be undone.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-danger-outline"
          onClick={() => setDialog('delete')}
        >
          <Icon name="trash" />
          Delete account
        </button>
      </div>

      {dialog === 'logout' && (
        <ConfirmDialog
          icon="logout"
          title="Log out from all devices?"
          yes="Yes, log out"
          no="Cancel"
          onYes={logoutAll}
          onClose={close}
        >
          You will be logged out everywhere, including this device. You can log in again
          with your mobile number.
        </ConfirmDialog>
      )}
      {dialog === 'delete' && (
        <ConfirmDialog
          icon="alert"
          danger
          title="Are you sure you want to delete this account?"
          yes="Yes, delete"
          no="No, keep it"
          onYes={askOtp}
          onClose={close}
        >
          Your profile, trip history and{' '}
          <strong>{formatNumber(wallet?.balance ?? 0)} TQ Coins</strong> will be deleted
          permanently. This can&apos;t be undone.
        </ConfirmDialog>
      )}
      {dialog === 'otp' && (
        <OtpDialog
          danger
          title="Verify to delete account"
          yes="Delete account"
          onResend={accountApi.sendDeleteOtp}
          onVerify={deleteAccount}
          onClose={close}
        >
          Enter the 4-digit OTP sent to <strong>{formatPhone(phone)}</strong>.
        </OtpDialog>
      )}
    </section>
  );
}
