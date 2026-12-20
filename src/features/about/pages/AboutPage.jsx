import clsx from 'clsx';
import { Link } from 'react-router-dom';
import PageBanner from '@/components/common/PageBanner';
import Icon from '@/components/ui/Icon/Icon';
import { ROUTES } from '@/constants/routes';
import { usePage } from '@/hooks/usePage';
import CountUp from '../components/CountUp';
import { INTRO, OFFICES, STATS, TEAM } from '../data/about';

export default function AboutPage() {
  usePage({
    bodyClass: 'inner-page about-page',
    title: 'About Us | Trip Quickly',
    description:
      'About Trip Quickly - our mission, our vision, our team and our offices.',
  });

  return (
    <>
      <PageBanner title="About Us" name="about" />

      <section className="about-intro">
        {INTRO.map(({ icon, title, text }) => (
          <article className="intro-card" key={title}>
            <span className="intro-icon">
              <Icon name={icon} />
            </span>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="about-stats" aria-label="Trip Quickly in numbers">
        <ul>
          {STATS.map(({ icon, count, label }) => (
            <li key={label}>
              <img src={icon} alt="" />
              <p className="stat-num">
                <CountUp end={count} />+
              </p>
              <p className="stat-label">{label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-team">
        <h2 className="about-title">Our Member</h2>
        <ul className="team-list">
          {TEAM.map(({ name, role, photo }) => (
            <li className="team-card" key={name}>
              <div className="team-photo">
                <img src={photo} alt={name} width="250" height="270" loading="lazy" />
              </div>
              <h3>{name}</h3>
              <p>{role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-offices">
        <h2 className="about-title">Our Offices</h2>
        <ul className="office-list">
          {OFFICES.map(({ name, note, main }) => (
            <li key={name} className={clsx(main && 'office-main')}>
              <Icon name="pin" />
              {name} {note && <small>{note}</small>}
            </li>
          ))}
        </ul>
        <p className="office-more">
          <Link to={ROUTES.contact} className="more-btn">
            Know More
          </Link>
        </p>
      </section>
    </>
  );
}
