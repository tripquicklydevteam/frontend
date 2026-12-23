import clsx from 'clsx';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useLoginFirst } from '@/hooks/useLoginFirst';
import { useShare } from '@/hooks/useShare';
import { formatCurrency } from '@/utils/formatCurrency';

// One row for each room and rate. highlightId: opened from a shared link (/hotels/...#room-1-2)
export default function RoomTable({ hotel, stayQuery, highlightId }) {
  if (hotel.offers.length === 0) {
    return <p className="room-none">The rooms are not online yet. Please call us.</p>;
  }
  return (
    <table className="room-table">
      <thead>
        <tr>
          <th scope="col">Room Type</th>
          <th scope="col">Room Facilities</th>
          <th scope="col">Price</th>
        </tr>
      </thead>
      <tbody>
        {hotel.offers.map((offer) => (
          <RoomRow
            key={offer.id}
            offer={offer}
            hotelName={hotel.name}
            bookTo={`${ROUTES.hotelBook(hotel.id)}?room=${offer.roomTypeId}&rate=${offer.ratePlanId}&${stayQuery}`}
            highlight={offer.id === highlightId}
          />
        ))}
      </tbody>
    </table>
  );
}

function RoomRow({ offer, hotelName, bookTo, highlight }) {
  const [message, share] = useShare();
  const loginFirst = useLoginFirst();
  return (
    <tr id={offer.id} className={clsx(highlight && 'flash')}>
      <th scope="row" className="room-type">
        <h3>{offer.name}</h3>
        <ul className="room-tags">
          {offer.tags.map(({ label, className }) => (
            <li key={label} className={className}>
              {label}
            </li>
          ))}
        </ul>
      </th>
      <td className="room-facility">
        <ul className="tick-list">
          {offer.facilities.map((facility) => (
            <li key={facility}>{facility}</li>
          ))}
        </ul>
      </td>
      <td className="room-price">
        <div className="room-price-info">
          {offer.savings > 0 && (
            <p>
              <span>You save {formatCurrency(offer.savings)}</span>
            </p>
          )}
          <strong>{formatCurrency(offer.price)}</strong>
          <small>
            Per room per night + {formatCurrency(offer.taxes)} taxes
            {offer.problem && <b className="room-problem">{offer.problem}</b>}
          </small>
        </div>
        <div className="room-btns">
          {!offer.problem && (
            <Link to={bookTo} className="room-book" onClick={loginFirst(bookTo)}>
              Book Now
            </Link>
          )}
          <button
            type="button"
            className="room-share share-btn"
            onClick={() =>
              share({
                title: document.title,
                text: `${offer.name} (${offer.rateName}) at ${hotelName}`,
                url: `${window.location.href.split('#')[0]}#${offer.id}`,
              })
            }
          >
            Share
          </button>
        </div>
        <p className="share-msg" role="status">
          {message}
        </p>
      </td>
    </tr>
  );
}
