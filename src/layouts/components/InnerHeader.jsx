import { Fragment, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { MAIN_NAV } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { LoginButton } from '@/features/auth';

export default function InnerHeader() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to={ROUTES.home} className="site-logo" onClick={close}>
          <img src="/images/logo.png" alt="Trip Quickly" />
        </Link>
        <button
          type="button"
          className={clsx('menu-toggle', open && 'open')}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={clsx('site-nav', open && 'open')} aria-label="Services">
          <ul>
            {MAIN_NAV.map((item) => {
              const active = item.activeFor.some((path) => pathname.startsWith(path));
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={clsx(active && 'active')}
                    aria-current={active ? 'page' : undefined}
                    onClick={close}
                  >
                    <img src={item.innerIcon} alt="" />
                    <span>
                      {item.lines.map((line, i) => (
                        <Fragment key={line}>
                          {i > 0 && (
                            <>
                              {' '}
                              <br />
                            </>
                          )}
                          {line}
                        </Fragment>
                      ))}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <LoginButton variant="inner" />
      </div>
    </header>
  );
}
