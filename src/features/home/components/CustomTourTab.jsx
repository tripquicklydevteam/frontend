import clsx from 'clsx';
import { ContactFields } from '@/components/forms/search';
import { TripFields, tripSchema, useTripForm } from '@/features/enquiry';

// Name, phone and trip details -> sent as an enquiry
export default function CustomTourTab() {
  const { form, message, setMessage, onSubmit } = useTripForm(tripSchema);
  const { isSubmitting } = form.formState;

  return (
    <form
      className="home-search custom-form"
      noValidate
      onSubmit={onSubmit}
      onInput={() => message?.type === 'error' && setMessage(null)}
    >
      <ContactFields register={form.register} />
      <TripFields form={form} />
      {message && (
        <p className={clsx('custom-msg', message.type)} role="status">
          {message.text}
        </p>
      )}
      <button type="submit" className="search-btn" disabled={isSubmitting}>
        <span>{isSubmitting ? 'Sending...' : 'Submit'}</span>
      </button>
    </form>
  );
}
