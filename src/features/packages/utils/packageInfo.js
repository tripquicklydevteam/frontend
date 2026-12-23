import { formatDate } from '@/utils/date';
import { htmlToParagraphs } from '@/utils/htmlToText';

// "4 Star" -> 4, null -> 0
export const getStars = (item) => Number.parseInt(item.hotel_category_rating, 10) || 0;

// Is there a travel date that can be booked online now?
export const canBookOnline = ({ pricing }) =>
  Boolean(pricing?.purchasable && pricing.travelDate?.dates?.length);

// Price to show: the sale price while a sale is running.
// discount: in % of the regular price (0 = no discount)
export function getPrice(pricing) {
  const { price, regularPrice, salePrice, onSale, currency } = pricing ?? {};
  const now = onSale && salePrice > 0 && salePrice < price ? salePrice : price;
  const discount = now < regularPrice ? Math.round((1 - now / regularPrice) * 100) : 0;
  return { price: now, regularPrice, discount, currency };
}

// A sale is for one travel date only: "Sale price for 14 Jan 2027 trip, offer ends 27 Dec 2026"
export function getSaleNote(pricing) {
  const { travelDate, endDate } = pricing?.activeSale ?? {};
  // no note when the sale price is not the one shown
  if (!travelDate || getPrice(pricing).price !== pricing.salePrice) return '';
  const ends = endDate ? `, offer ends ${formatDate(endDate)}` : '';
  return `Sale price for ${formatDate(travelDate)} trip${ends}`;
}

// What we know is included, from the package fields
export function getIncludes(item) {
  const stars = getStars(item);
  const hasFood = item.itinerary?.some(({ meals }) => meals && !/^none$/i.test(meals));
  return [
    stars > 0 && `${stars} Star Hotel`,
    item.train_ticket_included && 'Train Tickets',
    item.flight_ticket_included && 'Flight Tickets',
    hasFood && 'Food',
  ].filter(Boolean);
}

// One line per day of the itinerary, for "Tour Highlights"
export function getHighlights(item) {
  return (item.itinerary ?? []).flatMap(({ description }) =>
    htmlToParagraphs(description),
  );
}
