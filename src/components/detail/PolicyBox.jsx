import { CANCELLATION_POLICY, PAYMENT_POLICY } from '@/constants/policies';

export function PaymentPolicy() {
  return (
    <div className="policy-box">
      <h3>Payment Policy</h3>
      <ul className="tick-list">
        {PAYMENT_POLICY.map(([name, text]) => (
          <li key={name}>
            <strong>{name}</strong> {text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CancellationPolicy() {
  return (
    <div className="policy-box">
      <h3>Cancellation Policy</h3>
      <ul className="tick-list">
        {CANCELLATION_POLICY.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
    </div>
  );
}
