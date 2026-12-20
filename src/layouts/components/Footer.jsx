import { Link, useLocation } from 'react-router-dom';
import Icon from '@/components/ui/Icon/Icon';
import { FOOTER_LINKS, POLICY_LINKS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { APP_LINKS, EMAIL, PHONES, SOCIAL } from '@/constants/site';

const SOCIAL_LINKS = [
  { icon: 'facebook', href: SOCIAL.facebook, label: 'Trip Quickly on Facebook' },
  { icon: 'youtube', href: SOCIAL.youtube, label: 'Trip Quickly on YouTube' },
  {
    icon: 'whatsapp',
    href: SOCIAL.whatsapp,
    label: 'Chat with Trip Quickly on WhatsApp',
  },
];

const APPS = [
  { icon: 'android', name: 'Android App', href: APP_LINKS.android },
  { icon: 'apple', name: 'Apple App', href: APP_LINKS.apple },
];

function FooterLinks({ title, label, links }) {
  const { pathname } = useLocation();
  return (
    <nav className="footer-col" aria-label={label}>
      <h2>{title}</h2>
      <ul className="footer-links">
        {links.map(({ to, label: text }) => (
          <li key={to}>
            <Link to={to} aria-current={pathname === to ? 'page' : undefined}>
              {text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to={ROUTES.home} className="footer-logo">
            <img src="/images/logo.png" alt="Trip Quickly" />
          </Link>
          <p className="footer-about">
            Holiday packages, homestays, villas and hotels - planned by our travel experts
            for a better trip.
          </p>
          <ul className="footer-social">
            {SOCIAL_LINKS.map(({ icon, href, label }) => (
              <li key={icon}>
                <a href={href} target="_blank" rel="noopener" aria-label={label}>
                  <Icon name={icon} className="" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterLinks title="Quick Links" label="Pages" links={FOOTER_LINKS} />
        <FooterLinks title="Policies" label="Policies" links={POLICY_LINKS} />

        <div className="footer-col footer-contact-col">
          <h2>Call Us</h2>
          <ul className="footer-contact">
            {PHONES.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>
                  <Icon name="footer-phone" className="" />
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${EMAIL}`}>
                <Icon name="footer-mail" className="" />
                {EMAIL}
              </a>
            </li>
          </ul>
          <div className="footer-app">
            <h2>Download TripQuickly App</h2>
            <div className="app-btns">
              {APPS.map(({ icon, name, href }) => (
                <a
                  key={icon}
                  href={href || '#'}
                  aria-label={`Download the Trip Quickly ${name}`}
                  onClick={href ? undefined : (event) => event.preventDefault()}
                >
                  <Icon name={icon} className="" />
                  <span>
                    <small>Download</small>
                    <strong>{name}</strong>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Trip Quickly. All rights reserved.</p>
      </div>
    </footer>
  );
}
