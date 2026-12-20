import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { ACCOUNT_NAV } from '@/constants/navigation';
import { useDismiss } from '@/hooks/useDismiss';
import { useAuthStore } from '@/store/authStore';
import { useLoginModal } from '@/store/loginModalStore';
import { formatPhone } from '@/utils/phone';
import { useLogout } from '../hooks/useLogout';

// "Login or Create Account" -> after login: first name (or number) with the account menu.
// variant: "home" (on the photo) or "inner" (white header)
export default function LoginButton({ variant }) {
  const user = useAuthStore((state) => state.user);
  const openLogin = useLoginModal((state) => state.open);
  const linkClass = variant === 'home' ? 'home-login' : '';

  if (user) return <UserMenu user={user} variant={variant} linkClass={linkClass} />;

  const button = (
    <a
      href="#login"
      role="button"
      className={linkClass}
      onClick={(event) => {
        event.preventDefault();
        openLogin();
      }}
    >
      Login or Create Account
    </a>
  );
  return variant === 'home' ? button : <div className="login-btn">{button}</div>;
}

function UserMenu({ user, variant, linkClass }) {
  const logout = useLogout();
  const boxRef = useRef(null);
  const toggleRef = useRef(null);
  const [open, setOpen] = useState(false);
  const items = () => [...boxRef.current.querySelectorAll('[role="menuitem"]')];

  useDismiss(boxRef, open, (reason) => {
    setOpen(false);
    if (reason === 'escape') toggleRef.current.focus();
  });

  useEffect(() => {
    if (open) items()[0].focus();
  }, [open]);

  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!open || !step) return;
    event.preventDefault();
    const list = items();
    const index = list.indexOf(document.activeElement);
    list[(index + step + list.length) % list.length].focus();
  };

  return (
    <div
      className={clsx(
        variant === 'home' ? 'user-wrap' : 'login-btn',
        'is-user',
        open && 'open',
      )}
      ref={boxRef}
      onKeyDown={onKeyDown}
    >
      <a
        href="#account"
        role="button"
        ref={toggleRef}
        className={clsx(linkClass, 'user-toggle')}
        aria-haspopup="menu"
        aria-expanded={open}
        title="My account"
        onClick={(event) => {
          event.preventDefault();
          setOpen(!open);
        }}
      >
        {user.firstName || formatPhone(user.phone, false)}
      </a>
      <ul className="user-menu" role="menu">
        <li className="user-menu-head" role="none">
          <small>Logged in as</small>
          <strong className="user-menu-phone">{formatPhone(user.phone)}</strong>
        </li>
        {ACCOUNT_NAV.map(({ to, label, icon }) => (
          <li role="none" key={to}>
            <Link role="menuitem" to={to} onClick={() => setOpen(false)}>
              <img src={icon} alt="" />
              {label}
            </Link>
          </li>
        ))}
        <li role="none">
          <button type="button" role="menuitem" className="user-logout" onClick={logout}>
            <img src="/images/logout.png" alt="" />
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
}
