import { Link } from 'react-router-dom';
import Slider from '@/components/ui/Slider/Slider';
import { NORTH_EAST_TOURS } from '../data/home';

const BREAKPOINTS = [
  [1181, 4],
  [992, 3],
  [600, 2],
];

export default function NorthEastTours() {
  return (
    <section className="north-east">
      <article>
        <h2>
          NORTH <br />
          EAST <br />
          TOUR
        </h2>
        <div className="nb-slider-box">
          <Slider className="four-tile nb-slider" show={5} breakpoints={BREAKPOINTS}>
            {NORTH_EAST_TOURS.map(({ name, image, to }, i) => (
              <li key={i}>
                <Link to={to}>
                  <img src={image} alt="" />
                  <span>{name}</span>
                </Link>
              </li>
            ))}
          </Slider>
        </div>
      </article>
    </section>
  );
}
