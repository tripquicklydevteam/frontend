import { z } from 'zod';
import { isValidPhone } from '@/utils/phone';

const contact = {
  name: z.string().trim().min(1, 'Please enter your name.'),
  phone: z.string().refine(isValidPhone, 'Please enter a valid 10-digit mobile number.'),
};

const place = z.object({ name: z.string(), sub: z.string() });
const trip = {
  from: place,
  to: place,
  start: z.string().min(1, 'Please choose the start date.'),
  end: z.string().min(1, 'Please choose the end date.'),
  guests: z.object({ adults: z.number(), children: z.number() }),
};

export const tripSchema = z.object({ ...contact, ...trip });

export const enquirySchema = z
  .object({
    ...contact,
    ...trip,
    type: z.enum(['tour', 'hotel', 'general']),
    query: z.string(),
  })
  .refine((data) => data.type !== 'general' || data.query.trim(), {
    path: ['query'],
    message: 'Please write your query.',
  });

// What the API gets: only the fields of the chosen type
export function toPayload({ type, name, phone, from, to, start, end, guests, query }) {
  if (type === 'general') return { type, name, phone, query: query.trim() };
  const details = { type, name, phone, start, end, ...guests };
  return type === 'hotel'
    ? { ...details, location: from.name }
    : { ...details, from: from.name, to: to.name };
}
