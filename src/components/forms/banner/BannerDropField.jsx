import { useId, useRef } from 'react';
import clsx from 'clsx';
import { useDismiss } from '@/hooks/useDismiss';

// Read-only box that opens a panel: 1st click opens, 2nd click closes
export default function BannerDropField({
  className,
  label,
  text,
  popup,
  open,
  onOpenChange,
  ref,
  children,
}) {
  const id = useId();
  const boxRef = useRef(null);
  useDismiss(boxRef, open, () => onOpenChange(false));

  return (
    <li className={clsx('drop-field', className, open && 'open')} ref={boxRef}>
      <label htmlFor={id}>{label}</label>
      <input
        type="text"
        id={id}
        ref={ref}
        value={text}
        readOnly
        aria-haspopup={popup}
        aria-expanded={open}
        onClick={() => onOpenChange(!open)}
        onKeyDown={(event) => {
          if (['Enter', ' ', 'ArrowDown'].includes(event.key)) {
            event.preventDefault();
            onOpenChange(true);
          }
        }}
      />
      {children}
    </li>
  );
}
