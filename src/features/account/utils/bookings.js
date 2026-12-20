import { addDays, differenceInCalendarDays, startOfToday } from 'date-fns';
import { parseDate } from '@/utils/date';
import { plural } from '@/utils/number';

// Part payments of a holiday package (Payment Policy)
export const PARTS = [
  { name: '1st Payment', note: 'At the time of booking', share: 0.25 },
  { name: '2nd Payment', note: '60 days before journey', share: 0.25, daysBefore: 60 },
  { name: '3rd Payment', note: '30 days before journey', share: 0.25, daysBefore: 30 },
  { name: 'Final Payment', note: '7 days before journey', share: 0.25, daysBefore: 7 },
];

// The last part takes the rounding difference, so the parts always add up to the total
export function partAmount({ total }, index) {
  const each = Math.round(total * PARTS[index].share);
  return index === PARTS.length - 1 ? total - each * (PARTS.length - 1) : each;
}

export function partDueDate(booking, index) {
  const { daysBefore } = PARTS[index];
  return daysBefore
    ? addDays(parseDate(booking.journey), -daysBefore)
    : parseDate(booking.bookedOn);
}

// Amount paid, up to and including part `last`
export const paidAmount = (booking, last = PARTS.length - 1) =>
  booking.payments.reduce(
    (sum, { paidOn }, i) => (paidOn && i <= last ? sum + partAmount(booking, i) : sum),
    0,
  );

// Number of the next part to pay, -1 when everything is paid
export const nextPart = ({ payments }) => payments.findIndex(({ paidOn }) => !paidOn);
export const isFullyPaid = (booking) => nextPart(booking) === -1;

export const isPast = (date) => parseDate(date) < startOfToday();
export const canCancel = ({ status }, startDate) =>
  status === 'confirmed' && parseDate(startDate) > startOfToday();

export const countNights = ({ checkIn, checkOut }) =>
  differenceInCalendarDays(parseDate(checkOut), parseDate(checkIn));

export const guestText = ({ adults, children }) =>
  plural(adults, 'Adult') +
  (children ? `, ${plural(children, 'Child', 'Children')}` : '');
