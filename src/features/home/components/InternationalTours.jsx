import { useState } from 'react';
import { Link } from 'react-router-dom';
import Slider from '@/components/ui/Slider/Slider';
import { packagesTo } from '@/constants/routes';
import { PHONE } from '@/hooks/useMediaQuery';
import { INTERNATIONAL_TOURS } from '../data/home';

/* Plane windows: N full windows + a part of the next one. The windows sit at the left of
   each slide, so the slide width is picked to show exactly that part of the last window. */
function windowsToShow(list) {
  const phone = window.matchMedia(PHONE).matches;
  const peek = phone ? 0.5 : 0.6; // part of the last window that shows
  const spacing = phone ? 1.2 : 1.45; // best slide width = window width x spacing
  const box = list.clientWidth;
  const win = list.querySelector('img').offsetWidth;
  if (!box || !win) return 4;
  const room = box - win * peek;
  const full = Math.max(1, Math.floor(room / (win * spacing) + 0.05));
  return box / Math.max(room / full, win * 1.1);
}

export default function InternationalTours() {
  const [arrows, setArrows] = useState(null);

  return (
    <section className="international">
      <div className="inter-wrap">
        <div className="inter-head">
          <h2>
            INTERNATIONAL <br />
            Tour
          </h2>
          <div className="inter-arrows" ref={setArrows} />
        </div>
        <div className="inter-plane">
          <img className="plane-art" src="/images/flight.png" alt="" />
          <div className="inter-slider-box">
            <Slider className="inter-slider" show={windowsToShow} arrowsIn={arrows}>
              {INTERNATIONAL_TOURS.map(({ name, image }, i) => (
                <li key={i}>
                  <Link to={packagesTo(name)}>
                    <img src={image} alt="" />
                    <span>{name}</span>
                  </Link>
                </li>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
}
