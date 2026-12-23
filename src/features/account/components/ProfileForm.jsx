import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import clsx from 'clsx';
import { useForm } from 'react-hook-form';
import Icon from '@/components/ui/Icon/Icon';
import { useAuthStore } from '@/store/authStore';
import { formatPhone } from '@/utils/phone';
import { useSaveProfile } from '../api/accountQueries';
import { DOB_MIN, getDobMax, profileSchema } from '../schemas/profileSchema';

const GENDERS = [
  ['male', 'Male'],
  ['female', 'Female'],
  ['other', 'Other'],
];

export default function ProfileForm({ profile }) {
  const phone = useAuthStore((state) => state.user?.phone);
  const save = useSaveProfile();
  const [message, setMessage] = useState(null);
  const { register, handleSubmit, reset, setError, formState } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: profile,
  });
  const { errors } = formState;

  const submit = handleSubmit(async (data) => {
    try {
      reset(await save.mutateAsync(data));
      setMessage({ type: 'success', text: 'Your profile has been saved.' });
    } catch (error) {
      setMessage({ type: 'error', text: `Your profile was not saved. ${error.message}` });
    }
  });

  const onSubmit = (event) => {
    // half-typed date: the browser gives an empty value for it
    if (event.currentTarget.elements.dob.validity.badInput) {
      event.preventDefault();
      setError(
        'dob',
        { message: 'Please enter a valid date of birth.' },
        { shouldFocus: true },
      );
      return;
    }
    submit(event);
  };

  const field = (name) => ({
    id: `p-${name}`,
    className: clsx(errors[name] && 'is-error'),
    'aria-invalid': errors[name] ? true : undefined,
    ...register(name),
  });
  const errorText = (name) => (
    <p className="field-error" role="alert">
      {errors[name]?.message}
    </p>
  );

  return (
    <section className="acc-card" aria-labelledby="pd-title">
      <h2 id="pd-title">
        <Icon name="user" />
        Personal Details
      </h2>
      <p className="acc-card-sub">
        These details are used on your bookings and invoices.
      </p>

      <form
        className="profile-form"
        noValidate
        onSubmit={onSubmit}
        onInput={() => setMessage(null)}
        onReset={(event) => {
          event.preventDefault();
          reset();
          setMessage(null);
        }}
      >
        <div className="form-row">
          <label htmlFor="p-firstName">
            First Name <span className="req">*</span>
          </label>
          <input
            type="text"
            placeholder="Your first name"
            autoComplete="given-name"
            maxLength={40}
            {...field('firstName')}
          />
          {errorText('firstName')}
        </div>
        <div className="form-row">
          <label htmlFor="p-lastName">Last Name</label>
          <input
            type="text"
            placeholder="Your last name"
            autoComplete="family-name"
            maxLength={40}
            {...field('lastName')}
          />
          {errorText('lastName')}
        </div>

        <div className="form-row">
          <span className="form-label" id="p-phone-label">
            Mobile Number
          </span>
          <div className="phone-locked" role="group" aria-labelledby="p-phone-label">
            <span className="p-phone">{formatPhone(phone)}</span>
            <span className="verified">
              <Icon name="check" style={{ width: 12, height: 12 }} />
              Verified
            </span>
            <Icon name="lock" />
          </div>
          <p className="field-hint">
            <Icon name="info" />
            Your login number can&apos;t be changed.
          </p>
        </div>
        <div className="form-row">
          <label htmlFor="p-email">Email ID</label>
          <input
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            maxLength={80}
            {...field('email')}
          />
          {errorText('email')}
        </div>

        <div className="form-row">
          <span className="form-label" id="p-gender-label">
            Gender
          </span>
          <div
            className="gender-group"
            role="radiogroup"
            aria-labelledby="p-gender-label"
          >
            {GENDERS.map(([value, label]) => (
              <label key={value}>
                <input type="radio" value={value} {...register('gender')} />
                {label}
              </label>
            ))}
          </div>
        </div>
        <div className="form-row">
          <label htmlFor="p-dob">Date of Birth</label>
          <input
            type="date"
            autoComplete="bday"
            min={DOB_MIN}
            max={getDobMax()}
            {...field('dob')}
          />
          {errorText('dob')}
        </div>
        <p className="field-hint extras-hint">
          <Icon name="info" />
          Gender and date of birth are saved on this device only.
        </p>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={formState.isSubmitting}
          >
            <Icon name="check" />
            Save Changes
          </button>
          <button type="reset" className="btn btn-outline">
            Discard
          </button>
        </div>
      </form>
      <p className={clsx('acc-msg', message?.type)} role="status">
        {message?.text}
      </p>
    </section>
  );
}
