import { useLayoutEffect, useRef } from 'react';

// Native <dialog>: keyboard focus stays inside and Escape closes it.
// Mount it to open, unmount it (in onClose) to close.
export default function Dialog({ onClose, children, ...props }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    if (!dialog.open) dialog.showModal?.();
    return () => {
      dialog.close?.();
      if (opener?.isConnected) opener.focus?.();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      {...props}
      onClose={(event) => {
        // ignore a late "close" event after the dialog was opened again
        if (event.target === ref.current && !ref.current.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose(); // click on the dark background
      }}
    >
      {children}
    </dialog>
  );
}
