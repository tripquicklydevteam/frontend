import { Link } from 'react-router-dom';
import Slider from '@/components/ui/Slider/Slider';
import { formatCurrency } from '@/utils/formatCurrency';
import { TOP_10 } from '../data/home';

const BREAKPOINTS = [
  [1367, 6],
  [1181, 5],
  [992, 4],
  [768, 3],
  [600, 2],
];

export default function TopDestinations() {
  return (
    <section className="top-10-des">
      <div className="top-10-box">
        <h2>TOP 10 DESTINATIONS</h2>
        <Slider className="top-10-slider" show={7} breakpoints={BREAKPOINTS}>
          {TOP_10.map(({ name, image, to, price }, i) => (
            <li key={i}>
              <Link to={to}>
                <div className="top-10-thumb">
                  <img src={image} alt="" />
                </div>
                <p>{name}</p>
                <span>
                  Starting at {formatCurrency(price)}/-
                  <br />
                  Per person
                </span>
              </Link>
            </li>
          ))}
        </Slider>
      </div>
    </section>
  );
}
