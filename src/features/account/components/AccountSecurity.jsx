import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ConfirmDialog from '@/components/ui/Dialog/ConfirmDialog';
import Icon from '@/components/ui/Icon/Icon';
import { ROUTES } from '@/constants/routes';
import { authApi, useLogout } from '@/features/auth';
import { toast } from '@/store/toastStore';

// Log out from all devices, and delete account.
// TODO (API): there is no delete call yet. When there is: confirm -> OtpDialog -> deleted
export default function AccountSecurity() {
  const navigate = useNavigate();
  const logout = useLogout();
  const [dialog, setDialog] = useState(null); // 'logout' | 'delete'
  const close = () => setDialog(null);

  const logoutAll = async () => {
    try {
      await authApi.logout({ all: true });
      toast('Logged out from all devices.');
      logout();
    } catch (error) {
      toast(error.message);
    }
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
          title="Do you want to delete your account?"
          yes="Contact us"
          no="No, keep it"
          onYes={() => navigate(ROUTES.contact)}
          onClose={close}
        >
          Accounts can&apos;t be deleted online yet. Please contact us from your
          registered mobile number and our team will help you.
        </ConfirmDialog>
      )}
    </section>
  );
}
