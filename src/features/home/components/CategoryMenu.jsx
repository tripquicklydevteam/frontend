import { Link } from 'react-router-dom';
import { packagesIn } from '@/constants/routes';
import { TOUR_CATEGORIES } from '../data/home';

// Five coloured boxes at the bottom of the first screen
export default function CategoryMenu() {
  return (
    <nav className="second-menu" aria-label="Tour categories">
      <ul>
        {TOUR_CATEGORIES.map(({ key, label, icon }) => (
          <li key={key}>
            <Link to={packagesIn(key)}>
              <img src={icon} alt="" />
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
