import clsx from 'clsx';
import { Link } from 'react-router-dom';
import { useShare } from '@/hooks/useShare';
import { formatCurrency } from '@/utils/formatCurrency';

// highlightId: room opened from a shared link (/hotels/...#room-suite)
export default function RoomTable({ hotel, bookTo, highlightId }) {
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
        {hotel.rooms.map((room) => (
          <RoomRow
            key={room.id}
            room={room}
            hotelName={hotel.name}
            bookTo={bookTo}
            highlight={room.id === highlightId}
          />
        ))}
      </tbody>
    </table>
  );
}

function RoomRow({ room, hotelName, bookTo, highlight }) {
  const [message, share] = useShare();
  return (
    <tr id={room.id} className={clsx(highlight && 'flash')}>
      <th scope="row" className="room-type">
        <h3>{room.name}</h3>
        <ul className="room-tags">
          {room.tags.map(({ label, className }) => (
            <li key={label} className={className}>
              {label}
            </li>
          ))}
        </ul>
      </th>
      <td className="room-facility">
        <ul className="tick-list">
          {room.facilities.map((facility) => (
            <li key={facility}>{facility}</li>
          ))}
        </ul>
      </td>
      <td className="room-price">
        <div className="room-price-info">
          <p>
            <del>{formatCurrency(room.regularPrice)}</del>
            <span>{room.discount}% OFF</span>
          </p>
          <strong>{formatCurrency(room.price)}</strong>
          <small>Per night + {formatCurrency(room.taxes)} taxes</small>
        </div>
        <div className="room-btns">
          <Link to={bookTo} className="room-book">
            Book Now
          </Link>
          <button
            type="button"
            className="room-share share-btn"
            onClick={() =>
              share({
                title: document.title,
                text: `${room.shareTitle} at ${hotelName}`,
                url: `${window.location.href.split('#')[0]}#${room.id}`,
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
