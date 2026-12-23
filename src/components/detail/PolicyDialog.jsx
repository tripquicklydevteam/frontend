import Dialog from '@/components/ui/Dialog/Dialog';
import { CancellationPolicy, PaymentPolicy } from './PolicyBox';

export default function PolicyDialog({ onClose }) {
  return (
    <Dialog
      className="acc-dialog policy-dialog"
      aria-label="Payment and cancellation policy"
      onClose={onClose}
    >
      <PaymentPolicy />
      <CancellationPolicy />
      <div className="dialog-actions">
        <button type="button" className="btn btn-primary" onClick={onClose}>
          Close
        </button>
      </div>
    </Dialog>
  );
}
