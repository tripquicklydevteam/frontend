import { addDaysISO, daysFromToday, parseDate } from '@/utils/date';
import { clamp } from '@/utils/number';

export const MAX_ROOMS = 8;
export const MAX_GUESTS = 20;

// Reads the search from the URL and fills in what is missing or wrong
export function readHotelSearch(params) {
  const isDate = (value) => Boolean(parseDate(value));
  const number = (name) => Number.parseInt(params.get(name), 10) || 0;

  let checkin = params.get('checkin');
  if (!isDate(checkin) || checkin < daysFromToday(0)) checkin = daysFromToday(7);
  let checkout = params.get('checkout');
  if (!isDate(checkout) || checkout <= checkin) checkout = addDaysISO(checkin, 2);

  return {
    city: params.get('city')?.trim() || 'Goa',
    checkin,
    checkout,
    rooms: clamp(number('rooms') || 1, 1, MAX_ROOMS),
    guests: clamp(
      number('guests') || number('adults') + number('children') || 2,
      1,
      MAX_GUESTS,
    ),
  };
}
