import { plural } from '@/utils/number';
import CounterRow from './CounterRow';
import DropField from './DropField';

// value: { adults, children }
export default function GuestField({ value, onChange, maxAdults = 20 }) {
  const { adults, children } = value;
  return (
    <DropField
      className="guest-field"
      panelClassName="guest-dropdown"
      label="Guest"
      value={plural(adults + children, 'Guest')}
      sub={`${plural(adults, 'Adult')}, ${plural(children, 'Child', 'Children')}`}
    >
      {(close) => (
        <>
          <CounterRow
            label="Adults"
            note="12+ years"
            one="an adult"
            value={adults}
            min={1}
            max={maxAdults}
            onChange={(count) => onChange({ adults: count, children })}
          />
          <CounterRow
            label="Children"
            note="2–11 years"
            one="a child"
            value={children}
            min={0}
            max={10}
            onChange={(count) => onChange({ adults, children: count })}
          />
          <button type="button" className="guest-done" onClick={() => close()}>
            Done
          </button>
        </>
      )}
    </DropField>
  );
}
