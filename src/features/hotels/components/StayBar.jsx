import { useState } from 'react';
import { addDaysISO, daysFromToday } from '@/utils/date';
import { plural } from '@/utils/number';
import { MAX_CHILDREN, MAX_GUESTS, MAX_NIGHTS, MAX_ROOMS } from '../utils/hotelSearch';

const upTo = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

// Dates and guests above the room list. The prices change after "Check Prices".
export default function StayBar({ stay, isUpdating, onChange }) {
  const [form, setForm] = useState(stay);
  const { checkin, checkout, rooms, adults } = form;
  const set = (changes) => setForm((old) => ({ ...old, ...changes }));

  const select = (name, label, from, to, text) => (
    <label>
      <span>{label}</span>
      <select
        value={form[name]}
        onChange={(event) => set({ [name]: Number(event.target.value) })}
      >
        {upTo(from, to).map((count) => (
          <option key={count} value={count}>
            {text(count)}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <form
      className="stay-bar"
      aria-label="Dates and guests"
      onSubmit={(event) => {
        event.preventDefault();
        onChange({ ...form, rooms: Math.min(rooms, adults) });
      }}
    >
      <label>
        <span>Check-in</span>
        <input
          type="date"
          required
          min={daysFromToday(0)}
          value={checkin}
          onChange={({ target }) =>
            set({
              checkin: target.value,
              ...(target.value >= checkout && {
                checkout: addDaysISO(target.value, 1),
              }),
            })
          }
        />
      </label>
      <label>
        <span>Check-out</span>
        <input
          type="date"
          required
          min={checkin && addDaysISO(checkin, 1)}
          max={checkin && addDaysISO(checkin, MAX_NIGHTS)}
          value={checkout}
          onChange={({ target }) => set({ checkout: target.value })}
        />
      </label>
      {select('rooms', 'Rooms', 1, MAX_ROOMS, (count) => plural(count, 'Room'))}
      {select('adults', 'Adults', 1, MAX_GUESTS, (count) => plural(count, 'Adult'))}
      {select('children', 'Children', 0, MAX_CHILDREN, (count) =>
        plural(count, 'Child', 'Children'),
      )}
      <button type="submit" className="tq-btn" disabled={isUpdating}>
        {isUpdating ? 'Checking...' : 'Check Prices'}
      </button>
    </form>
  );
}
