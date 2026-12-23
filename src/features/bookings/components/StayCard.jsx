import { Link } from 'react-router-dom';
import { formatDate } from '@/utils/date';
import { money } from '@/utils/formatCurrency';
import { plural } from '@/utils/number';
import { newRoom } from '../utils/stay';
import ChoiceList from './ChoiceList';
import Stepper from './Stepper';

// Dates, room type and the guests of every room
export default function StayCard({
  hotel,
  stay,
  nights,
  backTo,
  offers,
  offer,
  rooms,
  maxRooms,
  onOffer,
  onRooms,
}) {
  const { occupancy } = offer;
  const setRoom = (index, changes) =>
    onRooms(rooms.map((room, i) => (i === index ? { ...room, ...changes } : room)));

  return (
    <section className="acc-card" aria-labelledby="stay-title">
      <h2 id="stay-title">Your Stay</h2>
      <p className="stay-dates">
        <strong>
          {formatDate(stay.checkin)} &ndash; {formatDate(stay.checkout)}
        </strong>{' '}
        ({plural(nights, 'night')}) <Link to={backTo}>Change dates</Link>
      </p>
      <ChoiceList
        isWide
        name="offer"
        label="Room type"
        value={offer.id}
        onChange={onOffer}
        options={offers.map(({ id, name, rateName, price }) => ({
          value: id,
          title: name,
          text: rateName,
          price: `${money(price)} / night`,
        }))}
      />
      {rooms.map(({ adults, childAges }, index) => (
        // the rooms have no id, only their place in the list
        <fieldset className="stay-room" key={index}>
          <legend>Room {index + 1}</legend>
          {rooms.length > 1 && (
            <button
              type="button"
              className="stay-remove"
              aria-label={`Remove room ${index + 1}`}
              onClick={() => onRooms(rooms.filter((_, i) => i !== index))}
            >
              Remove
            </button>
          )}
          <div className="book-persons">
            <strong>Adults</strong>
            <Stepper
              label={`Adults in room ${index + 1}`}
              value={adults}
              min={1}
              max={Math.min(occupancy.maxAdults, occupancy.max - childAges.length)}
              onChange={(value) => setRoom(index, { adults: value })}
            />
          </div>
          {(occupancy.maxChildren > 0 || childAges.length > 0) && (
            <div className="book-persons">
              <div>
                <strong>Children</strong>
                <small>Up to {hotel.childMaxAge} years</small>
              </div>
              <Stepper
                label={`Children in room ${index + 1}`}
                value={childAges.length}
                min={0}
                max={Math.min(occupancy.maxChildren, occupancy.max - adults)}
                onChange={(count) =>
                  setRoom(index, {
                    childAges: Array.from(
                      { length: count },
                      (_, i) => childAges[i] ?? '',
                    ),
                  })
                }
              />
            </div>
          )}
          {childAges.length > 0 && (
            <div className="stay-ages">
              {childAges.map((age, child) => (
                <label key={child}>
                  <span>Age of child {child + 1}</span>
                  <select
                    value={age}
                    onChange={(event) =>
                      setRoom(index, {
                        childAges: childAges.map((old, i) =>
                          i === child ? event.target.value : old,
                        ),
                      })
                    }
                  >
                    <option value="">Choose</option>
                    {Array.from({ length: hotel.childMaxAge + 1 }, (_, year) => (
                      <option key={year} value={year}>
                        {year === 0 ? 'Below 1' : year}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          )}
        </fieldset>
      ))}
      {rooms.length < maxRooms && (
        <button
          type="button"
          className="btn btn-outline stay-add"
          onClick={() => onRooms([...rooms, newRoom(Math.min(2, occupancy.maxAdults))])}
        >
          + Add a room
        </button>
      )}
    </section>
  );
}
