import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { DESTINATIONS, START_CITIES } from '@/constants/places';
import { daysFromToday } from '@/utils/date';
import { enquiryApi } from '../api/enquiryApi';
import { toPayload } from '../schemas/enquirySchema';

// Form state shared by the Enquiry form and the "Customized Tour" tab
export function useTripForm(schema, defaults) {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      phone: '',
      from: START_CITIES[0],
      to: DESTINATIONS.find(({ name }) => name === 'Goa'),
      start: daysFromToday(7),
      end: daysFromToday(11),
      guests: { adults: 2, children: 0 },
      query: '',
      ...defaults,
    },
  });
  const [message, setMessage] = useState(null); // { type: 'success' | 'error', text }

  const onSubmit = form.handleSubmit(
    async (data) => {
      try {
        await enquiryApi.send(toPayload(data));
        setMessage({
          type: 'success',
          text: `Thank you, ${data.name}! Our travel expert will call you on +91 ${data.phone} soon.`,
        });
        ['name', 'phone', 'query'].forEach((field) => form.setValue(field, ''));
      } catch (error) {
        setMessage({
          type: 'error',
          text: `Sorry, it was not sent (${error.message}). Please call us.`,
        });
      }
    },
    // one message line: show the first problem in the order of the fields
    (errors) => {
      const first = ['name', 'phone', 'start', 'end', 'query'].find(
        (field) => errors[field],
      );
      setMessage({
        type: 'error',
        text: errors[first]?.message ?? 'Please check the form.',
      });
    },
  );

  return { form, message, setMessage, onSubmit };
}
