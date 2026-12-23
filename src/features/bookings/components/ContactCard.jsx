import clsx from 'clsx';
import { formatPhone } from '@/utils/phone';

const GENDERS = ['male', 'female', 'other'];

// Who books, and the names of the travellers when the store asks for them
export default function ContactCard({
  form,
  phone,
  travellerCount,
  noteLabel = 'Note for our team (optional)',
}) {
  const { register, formState } = form;
  const { errors } = formState;

  const field = (name, error = errors[name]) => ({
    id: `b-${name}`,
    className: clsx(error && 'is-error'),
    'aria-invalid': error ? true : undefined,
    ...register(name),
  });
  const errorText = (error) => (
    <p className="field-error" role="alert">
      {error?.message}
    </p>
  );

  return (
    <section className="acc-card" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact Details</h2>
      <p className="acc-card-sub">We use these for your booking and invoice.</p>
      <div className="profile-form">
        <div className="form-row">
          <label htmlFor="b-firstName">
            First Name <span className="req">*</span>
          </label>
          <input
            type="text"
            autoComplete="given-name"
            maxLength={40}
            {...field('firstName')}
          />
          {errorText(errors.firstName)}
        </div>
        <div className="form-row">
          <label htmlFor="b-lastName">Last Name</label>
          <input
            type="text"
            autoComplete="family-name"
            maxLength={40}
            {...field('lastName')}
          />
          {errorText(errors.lastName)}
        </div>
        <div className="form-row">
          <span className="form-label" id="b-phone">
            Mobile Number
          </span>
          <div className="phone-locked" role="group" aria-labelledby="b-phone">
            <span className="p-phone">{formatPhone(phone)}</span>
          </div>
        </div>
        <div className="form-row">
          <label htmlFor="b-email">Email ID</label>
          <input
            type="email"
            placeholder="For your booking confirmation"
            autoComplete="email"
            maxLength={80}
            {...field('email')}
          />
          {errorText(errors.email)}
        </div>
      </div>

      {Array.from({ length: travellerCount }, (_, i) => {
        const problem = errors.travellers?.[i];
        const path = `travellers.${i}`;
        return (
          <fieldset className="book-traveller" key={i}>
            <legend>Traveller {i + 1}</legend>
            <div>
              <input
                type="text"
                placeholder="Full name"
                aria-label={`Name of traveller ${i + 1}`}
                maxLength={80}
                {...field(`${path}.name`, problem?.name)}
              />
              {errorText(problem?.name)}
            </div>
            <div>
              <input
                type="text"
                inputMode="numeric"
                placeholder="Age"
                aria-label={`Age of traveller ${i + 1}`}
                maxLength={3}
                {...field(`${path}.age`, problem?.age)}
              />
              {errorText(problem?.age)}
            </div>
            <div>
              <select
                aria-label={`Gender of traveller ${i + 1}`}
                {...field(`${path}.gender`, problem?.gender)}
              >
                <option value="">Gender</option>
                {GENDERS.map((gender) => (
                  <option key={gender} value={gender}>
                    {gender[0].toUpperCase() + gender.slice(1)}
                  </option>
                ))}
              </select>
              {errorText(problem?.gender)}
            </div>
          </fieldset>
        );
      })}

      <div className="book-note">
        <label htmlFor="b-note">{noteLabel}</label>
        <textarea
          rows={2}
          maxLength={2000}
          placeholder="Anything we should know?"
          {...field('note')}
        />
      </div>
    </section>
  );
}
