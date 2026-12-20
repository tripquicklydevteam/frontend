import { z } from 'zod';
import { daysFromToday } from '@/utils/date';

const NAME = /^[A-Za-z][A-Za-z .'-]*$/;
const tidy = (text) => text.trim().replace(/\s+/g, ' ');

export const DOB_MIN = '1920-01-01';
export const getDobMax = () => daysFromToday(-1);

const optional = (test, message) => (value) => value === '' || test(value) || message;
const rule = (schema, check) =>
  schema.superRefine((value, ctx) => {
    const result = check(value);
    if (result !== true) ctx.addIssue({ code: 'custom', message: result });
  });

export const profileSchema = z.object({
  firstName: rule(z.string().transform(tidy), (value) => {
    if (!value) return 'Please enter your first name.';
    return NAME.test(value) || 'Please use letters only.';
  }),
  lastName: rule(
    z.string().transform(tidy),
    optional((value) => NAME.test(value), 'Please use letters only.'),
  ),
  email: rule(
    z.string().transform(tidy),
    optional(
      (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value),
      'Please enter a valid email ID.',
    ),
  ),
  dob: rule(
    z.string(),
    optional(
      (value) => value >= DOB_MIN && value <= getDobMax(),
      'Please enter a valid date of birth.',
    ),
  ),
  gender: z
    .string()
    .nullable()
    .transform((value) => value ?? ''),
});
