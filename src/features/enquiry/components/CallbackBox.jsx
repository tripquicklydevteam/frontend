import { useId, useState } from 'react';
import clsx from 'clsx';
import { PHONES } from '@/constants/site';
import { isValidPhone } from '@/utils/phone';
import { enquiryApi } from '../api/enquiryApi';

// "Talk to Expert" box on the tour and hotel pages. about = what the guest is looking at
export default function CallbackBox({ about }) {
  const id = useId();
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(null);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!isValidPhone(phone)) {
      setMessage({ type: 'error', text: 'Please enter a valid 10 digit mobile number.' });
      return;
    }
    try {
      await enquiryApi.requestCallback({ phone, about });
      setPhone('');
      setMessage({
        type: 'success',
        text: 'Thank you! Our travel expert will call you soon.',
      });
    } catch {
      setMessage({ type: 'error', text: 'Sorry, it was not sent. Please call us.' });
    }
  };

  return (
    <div className="side-box callback-box">
      <h3 className="side-head">Talk to Expert</h3>
      <div className="callback-info">
        <img src="/images/call-back-icon.png" alt="" />
        <div>
          <h4>Need More Details?</h4>
          <p>
            Call: <a href={PHONES[0].href}>{PHONES[0].text}</a> /{' '}
            <a href={PHONES[1].href}>{PHONES[1].text}</a>
          </p>
        </div>
      </div>
      <div className="callback-form-box">
        <h4>Get a Call Back?</h4>
        <form className="inline-form callback-form" noValidate onSubmit={onSubmit}>
          <label htmlFor={id} className="sr-only">
            Mobile number
          </label>
          <input
            type="tel"
            id={id}
            placeholder="Enter Mobile Number"
            inputMode="numeric"
            autoComplete="tel-national"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value.replace(/\D/g, '').slice(0, 10));
              setMessage(null);
            }}
          />
          <button type="submit" disabled={phone.length !== 10}>
            Submit
          </button>
        </form>
        <p className={clsx('form-msg', message?.type)} role="status">
          {message?.text}
        </p>
      </div>
    </div>
  );
}
