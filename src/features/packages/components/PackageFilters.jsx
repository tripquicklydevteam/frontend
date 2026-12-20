import {
  CountTiles,
  FilterGroup,
  RangeSlider,
  starTiles,
  TickList,
} from '@/components/filters';
import { BUDGETS, NIGHTS, TYPES } from '../utils/packageFilters';
import { getStars } from '../utils/packageInfo';

export default function PackageFilters({ packages, filters, onChange }) {
  const set = (name) => (value) => onChange({ ...filters, [name]: value });
  const count = (field) => packages.filter((item) => item[field]).length;

  return (
    <>
      <FilterGroup title="Budget (Per person)">
        <TickList
          name="budget"
          options={BUDGETS}
          value={filters.budget}
          onChange={set('budget')}
        />
      </FilterGroup>
      <FilterGroup title="Tour Duration">
        <RangeSlider
          {...NIGHTS}
          value={filters.nights}
          onChange={set('nights')}
          format={(nights) => `${nights}N`}
          labels={['Minimum nights', 'Maximum nights']}
        />
      </FilterGroup>
      <FilterGroup title="Hotel Category">
        <CountTiles
          tiles={starTiles(packages.map(getStars))}
          value={filters.stars}
          onChange={set('stars')}
        />
      </FilterGroup>
      <FilterGroup title="Package Type">
        <TickList
          name="package-type"
          options={TYPES}
          value={filters.types}
          onChange={set('types')}
        />
      </FilterGroup>
      <FilterGroup title="Train / Flight">
        <CountTiles
          tiles={[
            {
              key: 'train',
              label: <img src="/images/train-count.png" alt="Train" />,
              count: count('train_ticket_included'),
            },
            {
              key: 'flight',
              label: <img src="/images/flight-count.png" alt="Flight" />,
              count: count('flight_ticket_included'),
            },
          ]}
          value={filters.transport}
          onChange={set('transport')}
        />
      </FilterGroup>
    </>
  );
}
