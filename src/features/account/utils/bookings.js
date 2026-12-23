import { startOfToday } from 'date-fns';
import { formatDate, parseDate } from '@/utils/date';
import { plural } from '@/utils/number';

/* The API answers for packages and hotels differ. These functions give both the same shape,
   the components only use that one. A list item has no details yet (hasDetails: false). */

const CLOSED = ['cancelled', 'refunded', 'failed'];

export const isPast = (date) => Boolean(date) && parseDate(date) < startOfToday();
export const showDate = (date) => (parseDate(date) ? formatDate(date) : '—');

const guestText = (adults, children) =>
  plural(adults, 'Adult') +
  (children ? `, ${plural(children, 'Child', 'Children')}` : '');

function toCancelled({ status, cancellation, refunded }) {
  if (!CLOSED.includes(status)) return null;
  return {
    at: cancellation?.at ?? null,
    refund: cancellation?.at ? (cancellation.refund ?? 0) : (refunded ?? 0),
    toWallet: cancellation?.refundTo === 'wallet',
  };
}

// Instalments. Only the first open one gets the Pay button.
export function toParts({ installments, travelDate, paid, balance }, total) {
  const list = installments?.length
    ? installments
    : [{ no: 1, label: 'Full payment', amount: total, paid, dueDate: null }];
  const firstOpen = list.findIndex((part) => part.paid < part.amount);
  return list.map((part, i) => {
    const isPaid = part.paid >= part.amount || balance <= 0;
    let state = 'upcoming';
    if (isPaid) state = 'paid';
    else if (part.status === 'overdue' || isPast(part.dueDate)) state = 'overdue';
    else if (part.status === 'due' || i === firstOpen) state = 'due';
    return {
      no: part.no,
      label: part.label,
      amount: part.amount,
      dueDate: part.dueDate ?? travelDate,
      state,
      isNext: !isPaid && i === firstOpen,
    };
  });
}

export function toHoliday(data) {
  const base = {
    type: 'holiday',
    id: data.number,
    status: data.status,
    statusLabel: data.statusLabel ?? data.status,
    bookedOn: data.createdAt,
    hasDetails: Boolean(data.items),
  };
  if (!base.hasDetails) {
    return {
      ...base,
      name: 'Holiday Package',
      start: data.travelDate,
      total: data.total,
      paid: data.amountPaid,
      balance: data.total - data.amountPaid,
      cancelled: toCancelled(data),
    };
  }
  const { items, totals, payments, cancellation, invoice } = data;
  // the amount of the next payment: everything that is due now, or else the next instalment
  const payNow = payments.dueNow > 0 ? payments.dueNow : payments.next?.amount;
  return {
    ...base,
    key: data.key,
    name: items.map(({ name }) => name).join(', '),
    kind: items[0]?.type === 'personal-package' ? 'Personal Package' : 'Group Package',
    start: payments.travelDate ?? items[0]?.travelDate,
    guests: plural(
      items.reduce((sum, { quantity }) => sum + quantity, 0),
      'Traveller',
    ),
    total: totals.total,
    paid: payments.paid,
    balance: payments.balance,
    parts: toParts(payments, totals.total),
    payNow: Math.min(payNow ?? payments.balance, payments.balance),
    canPay: payments.canPayOnline && payments.balance > 0,
    canCancel: Boolean(cancellation?.canCancel),
    cancelled: toCancelled({ ...data, refunded: totals.refunded }),
    hasInvoice: Boolean(invoice?.available),
  };
}

export function toHotel(data) {
  const base = {
    type: 'hotel',
    id: data.number,
    status: data.status,
    statusLabel: data.statusLabel ?? data.status,
    bookedOn: data.createdAt,
    name: data.hotel.name,
    kind: data.hotel.propertyTypeLabel,
    start: data.checkIn,
    end: data.checkOut,
    nights: data.nights,
    total: data.total,
    paid: data.amountPaid,
    balance: data.balance ?? data.total - data.amountPaid,
    cancelled: toCancelled(data),
    hasDetails: Boolean(data.rooms),
  };
  if (!base.hasDetails) return base;
  return {
    ...base,
    key: data.key,
    guests: guestText(data.adults, data.children),
    rooms: data.rooms.map(({ roomType }) => roomType).join(', '),
    payNow: data.payOnline?.balance ?? 0,
    canPay: Boolean(data.payOnline?.canPay),
    canCancel: Boolean(data.cancellation?.canCancel),
    hasInvoice: Boolean(data.invoice?.available),
  };
}

// "What cancelling would cost": hotels say "fee", packages say "charge"
export const toCancelCost = (data) => ({
  canCancel: data.canCancel,
  paid: data.paid ?? 0,
  charge: data.charge ?? data.fee ?? 0,
  refund: data.refund ?? 0,
  due: data.due ?? 0,
  policyText: data.policyText ?? '',
});

// { text, color, check } of the badge
export function bookingBadge({ status, statusLabel, balance, start, end, type }) {
  if (CLOSED.includes(status)) return { text: statusLabel, color: 'red' };
  if (isPast(end ?? start)) {
    return {
      text: type === 'hotel' ? 'Stay completed' : 'Trip completed',
      color: 'grey',
    };
  }
  if (type === 'holiday' && balance <= 0) {
    return { text: 'Fully paid', color: 'green', check: true };
  }
  return status === 'confirmed'
    ? { text: statusLabel, color: 'green', check: true }
    : { text: statusLabel, color: 'orange' };
}
