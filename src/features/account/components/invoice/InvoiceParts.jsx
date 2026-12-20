import { EMAIL, PHONES } from '@/constants/site';
import { useAuthStore } from '@/store/authStore';
import { formatDateTime } from '@/utils/date';
import { formatPhone } from '@/utils/phone';
import { useProfile } from '../../api/accountQueries';

export function InvoiceHead({ number, date }) {
  return (
    <div className="inv-head">
      <div>
        <img src="/images/logo.png" alt="Trip Quickly" />
        <p className="inv-co">
          Trip Quickly
          <br />
          {PHONES[0].label} &middot; {EMAIL}
        </p>
      </div>
      <div>
        <h1>Tax Invoice</h1>
        <p>
          Invoice No: <b>{number}</b>
          <br />
          Date: {formatDateTime(date)}
        </p>
      </div>
    </div>
  );
}

// rows: [[label, value]]
export function InvoiceDetails({ rows }) {
  const phone = useAuthStore((state) => state.user?.phone);
  const { data: profile } = useProfile();
  const name = [profile?.firstName, profile?.lastName].filter(Boolean).join(' ');

  return (
    <div className="inv-grid">
      <div>
        <span>Billed to</span>
        <b>
          {name && (
            <>
              {name}
              <br />
            </>
          )}
          {formatPhone(phone)}
          {profile?.email && (
            <>
              <br />
              {profile.email}
            </>
          )}
        </b>
      </div>
      {rows.map(([label, value]) => (
        <div key={label}>
          <span>{label}</span>
          <b>{value}</b>
        </div>
      ))}
    </div>
  );
}

export function InvoiceFoot() {
  return (
    <p className="inv-foot">
      This is a computer-generated invoice and does not need a signature.
      <br />
      Sample invoice - GST and company details will come from the booking system.
    </p>
  );
}
