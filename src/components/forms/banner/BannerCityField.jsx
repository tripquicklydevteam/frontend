import { useId, useRef, useState } from 'react';
import clsx from 'clsx';
import { useDismiss } from '@/hooks/useDismiss';

// Text box with city suggestions. value: the typed text. onPick: after choosing from the list
export default function BannerCityField({
  label,
  placeholder,
  places,
  listTitles = ['Popular cities', 'Matching cities'],
  emptyText = 'No city found',
  className,
  value,
  onChange,
  onPick,
  ref,
  required,
}) {
  const id = useId();
  const boxRef = useRef(null);
  const listRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState(''); // the full list shows until the user types
  const [focused, setFocused] = useState(-1);
  useDismiss(boxRef, open, () => setOpen(false));

  const search = filter.trim().toLowerCase();
  const found = places.filter(({ name }) => name.toLowerCase().includes(search));

  const show = (text = '') => {
    setFilter(text);
    setFocused(-1);
    setOpen(true);
  };

  const pick = (place) => {
    onChange(place.name);
    setOpen(false);
    onPick?.(place);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        show(value);
        return;
      }
      if (!found.length) return;
      const next =
        event.key === 'ArrowDown'
          ? Math.min(focused + 1, found.length - 1)
          : Math.max(focused - 1, 0);
      setFocused(next);
      listRef.current.querySelectorAll('a')[next].scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter' && open && focused >= 0) {
      event.preventDefault();
      pick(found[focused]);
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <li className={clsx('city-field', className)} ref={boxRef}>
      <label htmlFor={id}>{label}</label>
      <input
        type="text"
        id={id}
        ref={ref}
        placeholder={placeholder}
        autoComplete="off"
        required={required}
        value={value}
        onFocus={(event) => {
          const input = event.target;
          setTimeout(() => input.select());
          show();
        }}
        onClick={() => !open && show()}
        onChange={(event) => {
          onChange(event.target.value);
          show(event.target.value);
        }}
        onKeyDown={onKeyDown}
      />
      <ul className={clsx('city-suggest', open && 'show')} ref={listRef}>
        <li className="suggest-title">{listTitles[search ? 1 : 0]}</li>
        {found.length === 0 && <li className="suggest-empty">{emptyText}</li>}
        {found.map((place, i) => (
          <li key={place.name}>
            <a
              href="#city"
              tabIndex={-1}
              className={clsx(i === focused && 'focus')}
              onMouseDown={(event) => event.preventDefault()} // keep the focus in the text box
              onClick={(event) => {
                event.preventDefault();
                pick(place);
              }}
            >
              {place.name}
              <small>{place.sub}</small>
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}
