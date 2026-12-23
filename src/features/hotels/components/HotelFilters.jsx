import {
  CountTiles,
  FilterGroup,
  RangeSlider,
  starTiles,
  TickList,
} from '@/components/filters';
import { formatCurrency } from '@/utils/formatCurrency';
import { EMPTY_FILTERS, getAmenityOptions, PRICE, RATINGS } from '../utils/hotelFilters';

export default function HotelFilters({ hotels, filters, onChange }) {
  const set = (name) => (value) => onChange({ ...filters, [name]: value });
  const amenityOptions = getAmenityOptions(hotels);

  return (
    <>
      <FilterGroup title="Price Per Night">
        <RangeSlider
          {...PRICE}
          className="price-range"
          value={filters.price}
          onChange={set('price')}
          format={(price) => formatCurrency(price) + (price === PRICE.max ? '+' : '')}
          labels={['Minimum price per night', 'Maximum price per night']}
        />
      </FilterGroup>
      <FilterGroup title="Star Category">
        <CountTiles
          className="star-tile"
          tiles={starTiles(hotels.map(({ stars }) => stars))}
          value={filters.stars}
          onChange={set('stars')}
        />
      </FilterGroup>
      <FilterGroup title="Guest Rating">
        <TickList
          type="radio"
          name="rating"
          options={RATINGS}
          value={filters.rating}
          onChange={set('rating')}
        />
      </FilterGroup>
      {amenityOptions.length > 0 && (
        <FilterGroup title="Amenities">
          <TickList
            name="amenity"
            options={amenityOptions}
            value={filters.amenities}
            onChange={set('amenities')}
          />
        </FilterGroup>
      )}
      <button
        type="button"
        className="filter-clear"
        onClick={() => onChange(EMPTY_FILTERS)}
      >
        Clear all filters
      </button>
    </>
  );
}
