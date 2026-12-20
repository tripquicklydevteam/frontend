import { useId } from 'react';
import { cleanPhone } from '@/utils/phone';

// Name + Phone Number row. `register` comes from react-hook-form.
export default function ContactFields({ register }) {
  const id = useId();
  const phone = register('phone');
  return (
    <div className="search-fields contact-fields">
      <div className="search-field text-field">
        <label htmlFor={`${id}-name`}>
          <small>Name</small>
        </label>
        <input
          type="text"
          id={`${id}-name`}
          placeholder="Your full name"
          autoComplete="name"
          maxLength={60}
          {...register('name')}
        />
      </div>
      <div className="search-field text-field">
        <label htmlFor={`${id}-phone`}>
          <small>Phone Number</small>
        </label>
        <div className="phone-wrap">
          <span className="phone-code">+91</span>
          <input
            type="tel"
            id={`${id}-phone`}
            placeholder="10-digit mobile number"
            autoComplete="tel-national"
            inputMode="numeric"
            {...phone}
            onChange={(event) => {
              event.target.value = cleanPhone(event.target.value);
              return phone.onChange(event);
            }}
          />
        </div>
      </div>
    </div>
  );
}
