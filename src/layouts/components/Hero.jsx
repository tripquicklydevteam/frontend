import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import Icon from '@/components/ui/Icon/Icon';
import { MAIN_NAV } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { PHONES, SOCIAL } from '@/constants/site';
import { LoginButton } from '@/features/auth';

// First screen of the home pages: top bar + menu + the page's own search panel (children)
export default function Hero({ children, bottom }) {
  const { pathname } = useLocation();

  return (
    <section className="menu-container">
      <div className="logo-panel">
        <Link className="home-logo" to={ROUTES.home}>
          <img src="/images/logo.png" alt="Trip Quickly" />
        </Link>
        <div className="contact-bar">
          <div className="follow-us">
            <p>Follow Us:</p>
            <ul>
              <li>
                <a
                  href={SOCIAL.facebook}
                  target="_blank"
                  rel="noopener"
                  aria-label="Trip Quickly on Facebook"
                >
                  <Icon name="facebook" className="" />
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL.instagram || undefined}
                  target="_blank"
                  rel="noopener"
                  aria-label="Trip Quickly on Instagram"
                >
                  <Icon name="instagram" className="" />
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL.youtube}
                  target="_blank"
                  rel="noopener"
                  aria-label="Trip Quickly on YouTube"
                >
                  <img src="/images/logo-yt-w.png" alt="" />
                </a>
              </li>
            </ul>
          </div>
          <div className="call-us">
            <p>Call:</p>
            <ul>
              {PHONES.map(({ href, text }) => (
                <li key={href}>
                  <a href={href}>{text}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <LoginButton variant="home" />
      </div>

      <header className="home-header">
        <nav className="main-nav" aria-label="Services">
          <ul>
            {MAIN_NAV.map(({ to, label, icon }) => {
              const active = pathname === to;
              return (
                <li key={to}>
                  <Link
                    to={to}
                    className={clsx(active && 'active')}
                    aria-current={active ? 'page' : undefined}
                  >
                    <img src={icon} alt="" />
                    <span>{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="sub-nav">{children}</div>
      </header>
      {bottom}
    </section>
  );
}
