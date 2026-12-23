import clsx from 'clsx';

// Radio buttons as cards. options: [{ value, title, text, price }]
// isWide: one below the other
export default function ChoiceList({ name, label, options, value, onChange, isWide }) {
  return (
    <fieldset className={clsx('book-choices', isWide && 'is-wide')}>
      <legend>{label}</legend>
      {options.map((option) => (
        <label key={option.value} className={clsx(option.value === value && 'active')}>
          <input
            type="radio"
            name={name}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
          />
          <span>
            <strong>{option.title}</strong>
            {option.text && <small>{option.text}</small>}
          </span>
          {option.price && <b>{option.price}</b>}
        </label>
      ))}
    </fieldset>
  );
}
