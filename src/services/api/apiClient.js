import axios from 'axios';
import { useAuthStore } from '@/store/authStore';
import { API_ENDPOINTS } from './apiEndpoints';

const options = {
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30_000,
  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  withCredentials: true,
};

/* Add { withAuth: true } to a request that needs the signed-in customer:
     apiClient.post(url, body, { withAuth: true })
   It sends the access token and renews it when it has expired. */
const apiClient = axios.create(options);

let renewing = null;

async function renewToken(usedToken) {
  // another tab may have renewed it already, or logged out
  await useAuthStore.persist.rehydrate();
  const { accessToken, refreshToken, setTokens } = useAuthStore.getState();
  if (accessToken && accessToken !== usedToken) return accessToken;
  if (!refreshToken) throw new Error('Please log in again.');
  const { data } = await axios.post(
    API_ENDPOINTS.auth.refresh,
    { refreshToken },
    options,
  );
  setTokens(data.data);
  return data.data.accessToken;
}

// A refresh token works only once: using it twice ends the login on the server.
// So one renewal at a time, in this tab (renewing) and in all tabs (the lock).
function renewOnce(usedToken) {
  const renew = () => renewToken(usedToken);
  renewing ??= navigator.locks ? navigator.locks.request('tq-renew', renew) : renew();
  return renewing.finally(() => {
    renewing = null;
  });
}

apiClient.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState();
  if (config.withAuth && accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

apiClient.interceptors.response.use(undefined, async (error) => {
  const { config, response } = error;

  if (response?.status === 401 && config.withAuth && !config.isRetry) {
    const usedToken = String(config.headers.Authorization ?? '').replace('Bearer ', '');
    try {
      await renewOnce(usedToken);
    } catch (failure) {
      // no answer (network problem) or a server error: keep the login and try again later
      const status = failure.response?.status;
      if (failure.isAxiosError && !(status >= 400 && status < 500 && status !== 429)) {
        throw withMessage(failure);
      }
      // the login has ended, RootLayout listens to this
      window.dispatchEvent(new CustomEvent('auth:unauthorized'));
      throw withMessage(error);
    }
    return apiClient({ ...config, isRetry: true });
  }
  throw withMessage(error);
});

// error.message: the text from the API, it is written for customers
function withMessage(error) {
  const text = error.response?.data?.error?.message;
  if (text) error.message = text;
  else if (error.isAxiosError) {
    error.message = 'We could not reach the server. Please try again.';
  }
  return error;
}

export default apiClient;
