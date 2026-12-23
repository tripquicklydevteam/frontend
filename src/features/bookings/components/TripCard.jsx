import { formatDate } from '@/utils/date';
import { money } from '@/utils/formatCurrency';
import { plural } from '@/utils/number';
import { getPersonLimits } from '../utils/booking';
import ChoiceList from './ChoiceList';
import Stepper from './Stepper';

// Travel date, hotel category and number of travellers
export default function TripCard({ item, dates, selection, onChange }) {
  const { travelDate, quantity, variant } = selection;
  const variants = item.pricing.variants ?? [];
  const limits = getPersonLimits(item, travelDate);

  const chooseDate = (date) => {
    const { min, max } = getPersonLimits(item, date);
    onChange({ travelDate: date, quantity: Math.min(max, Math.max(min, quantity)) });
  };

  return (
    <section className="acc-card" aria-labelledby="trip-title">
      <h2 id="trip-title">Your Trip</h2>
      <ChoiceList
        name="date"
        label="Travel date"
        value={travelDate}
        onChange={chooseDate}
        options={dates.map((date) => ({ value: date, title: formatDate(date) }))}
      />
      {variants.length > 0 && (
        <ChoiceList
          name="variant"
          label="Category"
          value={variant}
          onChange={(key) => onChange({ variant: key })}
          options={variants.map(({ key, name, description, price }) => ({
            value: key,
            title: name,
            text: description,
            price: money(price),
          }))}
        />
      )}
      <div className="book-persons">
        <div>
          <strong>Travellers</strong>
          <small>
            Minimum {limits.min}, maximum {plural(limits.max, 'person', 'persons')}
          </small>
        </div>
        <Stepper
          label="Travellers"
          value={quantity}
          {...limits}
          onChange={(value) => onChange({ quantity: value })}
        />
      </div>
    </section>
  );
}
