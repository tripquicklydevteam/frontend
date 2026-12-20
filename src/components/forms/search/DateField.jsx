import { useRef } from 'react';
import { format } from 'date-fns';
import { parseDate } from '@/utils/date';

// The browser's own date picker, shown as "18 Dec’26 / Friday". value, min: "yyyy-MM-dd"
export default function DateField({ label, value, min, onChange }) {
  const inputRef = useRef(null);
  const date = parseDate(value);

  const openPicker = () => {
    const input = inputRef.current;
    try {
      input.showPicker();
    } catch {
      input.focus();
      input.click();
    }
  };

  return (
    <div className="search-field date-field">
      <button type="button" className="search-drop-btn date-btn" onClick={openPicker}>
        <small>{label}</small>
        <strong className={date ? 'date-text' : 'date-text placeholder'}>
          {date ? format(date, 'd MMM’yy') : 'Select date'}
        </strong>
        <span className="search-sub date-day">
          {date ? format(date, 'EEEE') : '\u00a0'}
        </span>
      </button>
      <input
        type="date"
        ref={inputRef}
        className="date-input"
        aria-label={label}
        tabIndex={-1}
        value={value}
        min={min}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
