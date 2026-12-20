import { useId, useRef, useState } from 'react';
import clsx from 'clsx';
import { useDismiss } from '@/hooks/useDismiss';

// One box of the search row: label, big value, small line and a dropdown.
// children = (close) => dropdown content
export default function DropField({
  className,
  label,
  value,
  sub,
  panelClassName,
  children,
}) {
  const id = useId();
  const boxRef = useRef(null);
  const buttonRef = useRef(null);
  const [open, setOpen] = useState(false);

  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) buttonRef.current.focus();
  };
  useDismiss(boxRef, open, (reason) => close(reason === 'escape'));

  return (
    <div className={clsx('search-field', className)} ref={boxRef}>
      <button
        type="button"
        className="search-drop-btn"
        ref={buttonRef}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <small>{label}</small>
        <strong>{value}</strong>
        <span className="search-sub">{sub || '\u00a0'}</span>
      </button>
      <div
        id={id}
        className={clsx('search-dropdown-content', panelClassName, open && 'show')}
      >
        {open && children(close)}
      </div>
    </div>
  );
}
