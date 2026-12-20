import { useId } from 'react';
import clsx from 'clsx';
import { useWatch } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { ContactFields } from '@/components/forms/search';
import { useTripForm } from '../hooks/useTripForm';
import { enquirySchema } from '../schemas/enquirySchema';
import TripFields from './TripFields';

const TYPES = [
  ['tour', 'Enquiry for Tour'],
  ['hotel', 'Enquiry for Hotel'],
  ['general', 'General Enquiry'],
];

/* Enquiry form (Enquiry + Contact Us pages). The fields change with the type.
   From a link: /enquiry?type=hotel&place=Goa  (type: tour | hotel | general) */
export default function EnquiryForm() {
  const queryId = useId();
  const [params] = useSearchParams();
  const linkType = TYPES.some(([type]) => type === params.get('type'))
    ? params.get('type')
    : 'tour';
  const place = params.get('place') ? { name: params.get('place'), sub: '' } : null;

  const { form, message, setMessage, onSubmit } = useTripForm(enquirySchema, {
    type: linkType,
    ...(place && (linkType === 'hotel' ? { from: place } : { to: place })),
  });
  const { control, register, formState } = form;
  const type = useWatch({ control, name: 'type' });

  return (
    <form
      className={clsx(
        'home-search custom-form enquiry-form',
        type === 'hotel' && 'is-hotel',
      )}
      noValidate
      onSubmit={onSubmit}
      onInput={() => message?.type === 'error' && setMessage(null)}
    >
      <fieldset className="enquiry-type">
        <legend className="sr-only">What is your enquiry about?</legend>
        {TYPES.map(([value, label]) => (
          <label key={value} className={clsx(type === value && 'active')}>
            <input
              type="radio"
              value={value}
              {...register('type', { onChange: () => setMessage(null) })}
            />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>

      <ContactFields register={register} />

      {type === 'general' ? (
        <div className="search-fields query-fields">
          <div className="search-field text-field query-field">
            <label htmlFor={queryId}>
              <small>Write Your Query</small>
            </label>
            <textarea
              id={queryId}
              rows={3}
              maxLength={1000}
              placeholder="Tell us how we can help you"
              {...register('query')}
            />
          </div>
        </div>
      ) : (
        <TripFields form={form} hotel={type === 'hotel'} />
      )}

      <p className={clsx('enquiry-msg', message?.type)} role="status">
        {message?.text}
      </p>
      <button type="submit" className="search-btn" disabled={formState.isSubmitting}>
        <span>{formState.isSubmitting ? 'Sending...' : 'Submit'}</span>
      </button>
    </form>
  );
}
