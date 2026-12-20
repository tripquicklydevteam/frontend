// "Adults 12+ years   (-) 2 (+)"
export default function CounterRow({ label, note, one, value, min, max, onChange }) {
  return (
    <div className="guest-row">
      <p>
        {label} <small>{note}</small>
      </p>
      <div className="guest-count">
        <button
          type="button"
          className="guest-minus"
          aria-label={`Remove ${one}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
        >
          &minus;
        </button>
        <output aria-live="polite">{value}</output>
        <button
          type="button"
          className="guest-plus"
          aria-label={`Add ${one}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
