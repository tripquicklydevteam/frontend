import { addDays, format, isValid, parseISO, startOfToday } from 'date-fns';

// All dates in forms and URLs are local "yyyy-MM-dd" text
export const toISODate = (date) => format(date, 'yyyy-MM-dd');
export const daysFromToday = (days) => toISODate(addDays(startOfToday(), days));
export const addDaysISO = (iso, days) => toISODate(addDays(parseISO(iso), days));

export function parseDate(value) {
  if (!value) return null;
  const date = value instanceof Date ? value : parseISO(value);
  return isValid(date) ? date : null;
}

export const formatDate = (value) => format(parseDate(value), 'd MMM yyyy');
export const formatDateTime = (value) => format(parseDate(value), 'd MMM yyyy, h:mm a');
