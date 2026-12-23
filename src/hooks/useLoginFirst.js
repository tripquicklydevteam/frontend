import { useAuthStore } from '@/store/authStore';
import { useLoginModal } from '@/store/loginModalStore';

// onClick for a link that needs a login: <Link to={to} onClick={loginFirst(to)}>
// Guests get the login popup and go to the page after it.
export function useLoginFirst() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const openLogin = useLoginModal((state) => state.open);
  return (to) => (event) => {
    if (isAuthenticated) return;
    event.preventDefault();
    openLogin({ redirectTo: to });
  };
}
