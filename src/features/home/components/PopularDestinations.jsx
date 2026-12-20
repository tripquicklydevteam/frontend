import { Link } from 'react-router-dom';
import { packagesTo } from '@/constants/routes';
import { POPULAR } from '../data/home';

export default function PopularDestinations() {
  return (
    <section className="popular-destination">
      <h2>Popular Destination</h2>
      <ul>
        {POPULAR.map(({ name, image, text }, i) => (
          <li key={i}>
            <Link to={packagesTo(name)}>
              <img src={image} alt="" />
              <div>
                <p>{name}</p>
                <span>{text}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
