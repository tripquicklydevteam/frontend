import clsx from 'clsx';
import { useToastStore } from '@/store/toastStore';

export default function Toaster() {
  const { text, visible } = useToastStore();
  return (
    <div
      className={clsx('acc-toast', visible && 'show')}
      role="status"
      aria-live="polite"
    >
      {text}
    </div>
  );
}
