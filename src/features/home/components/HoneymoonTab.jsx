import { Link } from 'react-router-dom';
import { packagesTo } from '@/constants/routes';
import { HONEYMOON_PLACES, HONEYMOON_TOURS } from '../data/home';
import TileList from './TileList';

export default function HoneymoonTab() {
  return (
    <>
      <ul className="honeymoon-list">
        {HONEYMOON_PLACES.map((place) => (
          <li key={place}>
            <Link to={packagesTo(place)}>{place}</Link>
          </li>
        ))}
      </ul>
      <TileList tiles={HONEYMOON_TOURS} />
    </>
  );
}
