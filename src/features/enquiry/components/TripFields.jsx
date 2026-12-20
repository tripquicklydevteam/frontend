import { Controller, useWatch } from 'react-hook-form';
import { CityField, DateField, GuestField } from '@/components/forms/search';
import { DESTINATIONS, START_CITIES } from '@/constants/places';
import { daysFromToday } from '@/utils/date';

// Starting City | Going City | Start Date | End Date | Guest. hotel: "Location" and no Going City
export default function TripFields({ form, hotel = false }) {
  const { control, getValues, setValue } = form;
  const start = useWatch({ control, name: 'start' });
  const render = (name, field) => (
    <Controller
      control={control}
      name={name}
      render={({ field: props }) => field(props)}
    />
  );

  return (
    <div className="search-fields trip-fields">
      {render('from', ({ value, onChange }) => (
        <CityField
          label={hotel ? 'Location' : 'Starting City'}
          question={hotel ? 'Which city or area?' : 'Where are you starting from?'}
          placeholder="Type a city"
          listTitle="Popular Cities"
          places={START_CITIES}
          value={value}
          onChange={onChange}
        />
      ))}
      {!hotel &&
        render('to', ({ value, onChange }) => (
          <CityField
            label="Going City"
            question="Where do you want to go?"
            placeholder="Want to go"
            listTitle="Popular Places"
            places={DESTINATIONS}
            value={value}
            onChange={onChange}
          />
        ))}
      {render('start', ({ value, onChange }) => (
        <DateField
          label="Travel Start Date"
          min={daysFromToday(0)}
          value={value}
          onChange={(date) => {
            onChange(date);
            // the end date can't be before the start date
            if (date && getValues('end') < date) setValue('end', date);
          }}
        />
      ))}
      {render('end', ({ value, onChange }) => (
        <DateField
          label="Travel End Date"
          min={start || daysFromToday(0)}
          value={value}
          onChange={onChange}
        />
      ))}
      {render('guests', ({ value, onChange }) => (
        <GuestField value={value} onChange={onChange} />
      ))}
    </div>
  );
}
