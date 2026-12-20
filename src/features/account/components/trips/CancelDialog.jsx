import ConfirmDialog from '@/components/ui/Dialog/ConfirmDialog';
import { toast } from '@/store/toastStore';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatNumber } from '@/utils/number';
import { useCancelBooking } from '../../api/accountQueries';

// type: 'holiday' | 'hotel'. paid: amount that comes back as TQ Coin
export default function CancelDialog({ type, booking, paid, label, onClose }) {
  const cancel = useCancelBooking();
  const { id } = booking;

  // mutateAsync: this dialog is already closed when the answer comes
  const onYes = async () => {
    try {
      const { coins } = await cancel.mutateAsync({ type, id });
      toast(`Booking ${id} cancelled. ${formatNumber(coins)} TQ Coins credited.`);
      document.getElementById(id)?.focus({ preventScroll: true });
    } catch (error) {
      toast(`The booking was not cancelled. ${error.message}`);
    }
  };

  return (
    <ConfirmDialog
      icon="alert"
      danger
      title="Are you sure you want to cancel this booking?"
      yes="Yes, cancel"
      no="No, keep it"
      onYes={onYes}
      onClose={onClose}
    >
      {label}
      <br />
      Booking ID <strong>{id}</strong>
      <br />
      <br />
      The amount you paid (<strong>{formatCurrency(paid)}</strong>) will be credited to
      your wallet as TQ Coin, as per the cancellation policy.
    </ConfirmDialog>
  );
}
