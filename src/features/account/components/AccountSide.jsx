import { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ACCOUNT_NAV } from '@/constants/navigation';
import { useLogout } from '@/features/auth';
import { useAuthStore } from '@/store/authStore';
import { formatNumber } from '@/utils/number';
import { formatPhone } from '@/utils/phone';
import { useProfile, useWallet } from '../api/accountQueries';

export default function AccountSide() {
  const { pathname } = useLocation();
  const navRef = useRef(null);
  const logout = useLogout();
  const user = useAuthStore((state) => state.user);
  const { data: profile } = useProfile();
  const { data: wallet } = useWallet();
  const name = [profile?.firstName, profile?.lastName].filter(Boolean).join(' ');
  const initials = name
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2);

  // Tablet / phone: the menu is a scrolling strip, keep the current page in view
  useEffect(() => {
    const nav = navRef.current;
    const current = nav.querySelector('[aria-current="page"]')?.parentElement;
    if (current && nav.scrollWidth > nav.clientWidth) {
      nav.scrollLeft = current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
    }
  }, [pathname]);

  return (
    <aside className="account-side" aria-label="My account">
      <div className="side-user">
        <span className="side-avatar" aria-hidden="true">
          {initials || 'TQ'}
        </span>
        <div className="side-user-info">
          <small>Hello,</small>
          <strong className="side-name">{name || 'Traveller'}</strong>
          <span className="side-phone">{formatPhone(user?.phone)}</span>
        </div>
      </div>
      <nav>
        <ul className="side-nav" ref={navRef}>
          {ACCOUNT_NAV.map(({ to, label, icon, showCoins }) => (
            <li key={to}>
              <NavLink to={to}>
                <img src={icon} alt="" />
                {label}{' '}
                {showCoins && wallet && (
                  <span className="side-coin" title="TQ Coin balance">
                    {formatNumber(wallet.balance)}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
          <li>
            <button type="button" className="side-logout" onClick={logout}>
              <img src="/images/logout.png" alt="" />
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
