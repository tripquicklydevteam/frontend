import { useEffect, useRef, useState } from 'react';
import DropField from './DropField';

// value: { name, sub }. Type to filter, pick from the list or press Enter for any other place.
export default function CityField({ value, onChange, label, ...listProps }) {
  return (
    <DropField className="city-field" label={label} value={value.name} sub={value.sub}>
      {(close) => (
        <CityList
          {...listProps}
          onPick={(place) => {
            onChange(place);
            close();
          }}
        />
      )}
    </DropField>
  );
}

function CityList({ places, question, placeholder, listTitle, onPick }) {
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [text, setText] = useState('');
  const typed = text.trim();
  const found = places.filter(({ name }) =>
    name.toLowerCase().includes(typed.toLowerCase()),
  );

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const focusItem = (index) => listRef.current.querySelectorAll('button')[index]?.focus();

  const onInputKey = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault(); // don't submit the form while typing
      if (found.length === 1) onPick(found[0]);
      else if (typed) onPick({ name: typed, sub: '' });
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusItem(0);
    }
  };

  const onItemKey = (event, index) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusItem(Math.min(index + 1, found.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (index > 0) focusItem(index - 1);
      else inputRef.current.focus();
    }
  };

  return (
    <>
      <input
        type="text"
        ref={inputRef}
        className="search-input"
        aria-label={question}
        placeholder={placeholder}
        autoComplete="off"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={onInputKey}
      />
      <p>{listTitle}</p>
      <ul className="search-list" ref={listRef}>
        {found.map((place, i) => (
          <li key={place.name}>
            <button
              type="button"
              onClick={() => onPick(place)}
              onKeyDown={(event) => onItemKey(event, i)}
            >
              {place.name}
            </button>
          </li>
        ))}
      </ul>
      {found.length === 0 && (
        <p className="search-empty">Press Enter to choose &ldquo;{typed}&rdquo;</p>
      )}
    </>
  );
}
