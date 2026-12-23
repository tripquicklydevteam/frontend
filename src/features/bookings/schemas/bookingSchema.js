import { z } from 'zod';
import { profileSchema } from '@/features/account';

const traveller = z.object({
  name: z.string().trim().min(2, 'Please enter the full name.'),
  age: z
    .string()
    .refine(
      (value) => /^\d{1,3}$/.test(value) && Number(value) <= 120,
      'Please enter the age.',
    ),
  gender: z.string().min(1, 'Please choose.'),
});

export const bookingSchema = profileSchema
  .pick({ firstName: true, lastName: true, email: true })
  .extend({
    travellers: z.array(traveller), // empty when the store does not ask for names
    note: z.string().trim().max(2000),
    terms: z.boolean(),
  });
