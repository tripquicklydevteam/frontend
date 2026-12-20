import { useRef, useState } from 'react';
import clsx from 'clsx';
import { plural } from '@/utils/number';
import BannerDropField from './BannerDropField';

// Number list: "1 Room, 2 Rooms ... max"
export default function BannerPickField({ label, one, max, className, value, onChange }) {
  const inputRef = useRef(null);
  const [open, setOpen] = useState(false);

  return (
    <BannerDropField
      className={className}
      label={label}
      text={plural(value, one)}
      popup="listbox"
      open={open}
      onOpenChange={setOpen}
      ref={inputRef}
    >
      <ul className="drop-panel guest-list" role="listbox" aria-label={label}>
        {Array.from({ length: max }, (_, i) => i + 1).map((count) => (
          <li key={count} role="option" aria-selected={count === value}>
            <a
              href="#pick"
              tabIndex={open ? 0 : -1}
              className={clsx(count === value && 'selected')}
              onClick={(event) => {
                event.preventDefault();
                onChange(count);
                setOpen(false);
                inputRef.current.focus();
              }}
            >
              {plural(count, one)}
            </a>
          </li>
        ))}
      </ul>
    </BannerDropField>
  );
}
