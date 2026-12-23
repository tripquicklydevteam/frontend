import { money } from '@/utils/formatCurrency';
import Stepper from './Stepper';

// Stay packages of the hotel: breakfast, pickup... value: { key: quantity }
export default function ExtrasCard({ extras, value, onChange }) {
  return (
    <section className="acc-card" aria-labelledby="extras-title">
      <h2 id="extras-title">Add to Your Stay</h2>
      {extras.map(({ key, name, description, price, chargeLabel, maxQuantity }) => (
        <div className="book-persons" key={key}>
          <div>
            <strong>{name}</strong>
            {description && <small>{description}</small>}
            <small>
              {money(price)} + taxes &middot; {chargeLabel}
            </small>
          </div>
          <Stepper
            label={name}
            value={value[key] ?? 0}
            min={0}
            max={maxQuantity ?? 1}
            onChange={(count) => onChange({ ...value, [key]: count })}
          />
        </div>
      ))}
    </section>
  );
}
