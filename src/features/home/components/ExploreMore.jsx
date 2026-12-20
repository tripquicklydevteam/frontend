import { Link } from 'react-router-dom';
import { packagesTo } from '@/constants/routes';
import { EXPLORE_GROUPS } from '../data/home';

export default function ExploreMore() {
  return (
    <section className="explore-more">
      <h2>EXPLORE MORE</h2>
      <ul className="explore-list">
        {EXPLORE_GROUPS.map(({ name, image, places }) => (
          <li key={name}>
            <div className="explore-thumb">
              <img src={image} alt="" />
              <Link to={packagesTo(name)}>{name}</Link>
            </div>
            <ul>
              {places.map((place) => (
                <li key={place}>
                  <Link to={packagesTo(place)}>{place}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <img className="explore-art" src="/images/explore-art.png" alt="" />
    </section>
  );
}
