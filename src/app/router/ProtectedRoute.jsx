import { useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuthStore } from '@/store/authStore';

// Account pages need a login. Guests go to the home page with the login popup open and
// come back here after the OTP. (The server must check the login too.)
export default function ProtectedRoute() {
  const { pathname, search, hash } = useLocation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [cameLoggedIn] = useState(isAuthenticated);

  if (isAuthenticated) return <Outlet />;
  // Logged out on this page: just go home, don't ask to log in again
  const state = cameLoggedIn ? null : { loginFor: pathname + search + hash };
  return <Navigate to={ROUTES.home} replace state={state} />;
}
