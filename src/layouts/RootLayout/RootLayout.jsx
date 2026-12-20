import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router-dom';
import Toaster from '@/components/ui/Toaster/Toaster';
import { LoginModal, REFERRAL_LENGTH } from '@/features/auth';
import { AUTH_STORAGE_KEY, useAuthStore } from '@/store/authStore';
import { useLoginModal } from '@/store/loginModalStore';

// Around every page: login popup, toast, scroll to top on a new page
export default function RootLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const openLogin = useLoginModal((state) => state.open);

  // Sent here by a page that needs a login (see ProtectedRoute)
  const loginFor = location.state?.loginFor;
  useEffect(() => {
    if (!loginFor) return;
    openLogin({ redirectTo: loginFor });
    navigate('.', { replace: true, state: null });
  }, [loginFor, navigate, openLogin]);

  // Referral link /?ref=CODE : open the popup with the code filled in
  useEffect(() => {
    const code = (
      new URLSearchParams(window.location.search).get('ref') ?? ''
    ).toUpperCase();
    const isCode = /^[A-Z0-9]+$/.test(code) && code.length === REFERRAL_LENGTH;
    if (isCode && !useAuthStore.getState().isAuthenticated) openLogin({ referral: code });
  }, [openLogin]);

  // Logged in or out in another tab
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === AUTH_STORAGE_KEY) useAuthStore.persist.rehydrate();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <>
      <Outlet />
      <LoginModal />
      <Toaster />
      {/* a freshly loaded page has no key of its own, use its address */}
      <ScrollRestoration
        getKey={({ key, pathname }) => (key === 'default' ? pathname : key)}
      />
    </>
  );
}
