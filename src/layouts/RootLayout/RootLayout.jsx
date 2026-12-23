import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router-dom';
import Toaster from '@/components/ui/Toaster/Toaster';
import { authApi, cleanReferral, LoginModal, REFERRAL_LENGTH } from '@/features/auth';
import { AUTH_STORAGE_KEY, useAuthStore } from '@/store/authStore';
import { useLoginModal } from '@/store/loginModalStore';
import { toast } from '@/store/toastStore';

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
    const code = cleanReferral(
      new URLSearchParams(window.location.search).get('ref') ?? '',
    );
    const isCode = code.length === REFERRAL_LENGTH;
    if (isCode && !useAuthStore.getState().isAuthenticated) openLogin({ referral: code });
  }, [openLogin]);

  // The login has ended on the server (see apiClient)
  const queryClient = useQueryClient();
  useEffect(() => {
    const onEnded = () => {
      const { isAuthenticated, clearAuth } = useAuthStore.getState();
      if (!isAuthenticated) return;
      clearAuth();
      queryClient.removeQueries({ queryKey: ['account'] });
      toast('Your login has ended. Please log in again.');
    };
    window.addEventListener('auth:unauthorized', onEnded);
    // On opening the site: is the login still valid?
    const { isAuthenticated, updateUser } = useAuthStore.getState();
    if (isAuthenticated) {
      authApi.me().then(updateUser, () => {
        // no connection: try again next time
      });
    }
    return () => window.removeEventListener('auth:unauthorized', onEnded);
  }, [queryClient]);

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
