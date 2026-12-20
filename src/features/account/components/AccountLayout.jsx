import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import AccountSide from './AccountSide';

// Side panel + the open account page
export default function AccountLayout() {
  return (
    <div className="account-wrap">
      <AccountSide />
      <main className="account-main">
        <Suspense fallback={<div className="page-loading">Loading...</div>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
