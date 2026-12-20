import { plural } from '@/utils/number';
import CounterRow from './CounterRow';
import DropField from './DropField';

export default function RoomField({ value, onChange }) {
  return (
    <DropField
      className="room-field"
      panelClassName="guest-dropdown"
      label="Room"
      value={plural(value, 'Room')}
      sub="Deluxe / Family"
    >
      {(close) => (
        <>
          <CounterRow
            label="Rooms"
            note="Up to 10 per booking"
            one="a room"
            value={value}
            min={1}
            max={10}
            onChange={onChange}
          />
          <button type="button" className="guest-done" onClick={() => close()}>
            Done
          </button>
        </>
      )}
    </DropField>
  );
}
