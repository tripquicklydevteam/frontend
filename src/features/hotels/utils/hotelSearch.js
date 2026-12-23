import { differenceInCalendarDays } from 'date-fns';
import { addDaysISO, daysFromToday, parseDate } from '@/utils/date';
import { clamp } from '@/utils/number';
import { KINDS } from './hotelKinds';

export const MAX_ROOMS = 10;
export const MAX_GUESTS = 20;
export const MAX_CHILDREN = 10;
export const MAX_NIGHTS = 30;

export const countNights = (checkin, checkout) =>
  differenceInCalendarDays(parseDate(checkout), parseDate(checkin));

// Reads the search from the URL and fills in what is missing or wrong. city '' = everywhere
export function readHotelSearch(params) {
  const isDate = (value) => Boolean(parseDate(value));
  const number = (name) => Number.parseInt(params.get(name), 10) || 0;

  let checkin = params.get('checkin');
  if (!isDate(checkin) || checkin < daysFromToday(0)) checkin = daysFromToday(7);
  let checkout = params.get('checkout');
  if (!isDate(checkout) || checkout <= checkin) checkout = addDaysISO(checkin, 2);
  const lastCheckout = addDaysISO(checkin, MAX_NIGHTS);
  if (checkout > lastCheckout) checkout = lastCheckout;

  // every room needs an adult
  const adults = clamp(number('adults') || number('guests') || 2, 1, MAX_GUESTS);
  return {
    kind: KINDS[params.get('type')] ? params.get('type') : 'hotel',
    city: params.get('city')?.trim() ?? '',
    checkin,
    checkout,
    rooms: clamp(number('rooms') || 1, 1, Math.min(MAX_ROOMS, adults)),
    adults,
    children: clamp(number('children'), 0, Math.min(MAX_CHILDREN, MAX_GUESTS - adults)),
  };
}

// The part of the search that the hotel page and the booking page need, for links
export const toStayQuery = ({ checkin, checkout, rooms, adults, children }) =>
  new URLSearchParams({ checkin, checkout, rooms, adults, children }).toString();

export const toSearchQuery = ({ kind, city, ...stay }) =>
  `${new URLSearchParams({ type: kind, ...(city && { city }) })}&${toStayQuery(stay)}`;

// Shares the guests over the rooms: 5 adults in 2 rooms -> 3 + 2
export function splitGuests({ rooms, adults, children }) {
  const share = (count, i) => Math.floor(count / rooms) + (i < count % rooms ? 1 : 0);
  return Array.from({ length: rooms }, (_, i) => ({
    adults: share(adults, i),
    // the last rooms have fewer adults, so they get the extra children
    children: share(children, rooms - 1 - i),
  }));
}
