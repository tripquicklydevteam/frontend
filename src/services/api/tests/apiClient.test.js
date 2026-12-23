import axios, { AxiosError } from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useAuthStore } from '@/store/authStore';
import apiClient from '../apiClient';

const reply = (config, status, data) => {
  const response = { status, data, config, headers: {} };
  if (status < 400) return response;
  throw new AxiosError('failed', undefined, config, null, response);
};
const get = () => apiClient.get('/me', { withAuth: true });

describe('apiClient', () => {
  const onEnded = vi.fn();

  beforeEach(() => {
    useAuthStore.getState().setSession({
      user: { phone: '9876543210', firstName: '' },
      accessToken: 'old',
      refreshToken: 'r1',
    });
    // only the token "new" is accepted
    apiClient.defaults.adapter = async (config) =>
      config.headers.Authorization === 'Bearer new'
        ? reply(config, 200, 'ok')
        : reply(config, 401, { error: { message: 'Expired' } });
    window.addEventListener('auth:unauthorized', onEnded);
  });

  afterEach(() => {
    window.removeEventListener('auth:unauthorized', onEnded);
    onEnded.mockReset();
    vi.restoreAllMocks();
    useAuthStore.getState().clearAuth();
  });

  it('renews an expired token once and repeats the requests', async () => {
    const renew = vi.spyOn(axios, 'post').mockResolvedValue({
      data: { data: { accessToken: 'new', refreshToken: 'r2' } },
    });
    const answers = await Promise.all([get(), get(), get()]);
    expect(answers.map(({ data }) => data)).toEqual(['ok', 'ok', 'ok']);
    expect(renew).toHaveBeenCalledTimes(1);
    expect(renew.mock.calls[0][1]).toEqual({ refreshToken: 'r1' });
    expect(useAuthStore.getState().refreshToken).toBe('r2');
  });

  it('reports the end of the login when the refresh token is refused', async () => {
    vi.spyOn(axios, 'post').mockRejectedValue(
      new AxiosError('x', undefined, {}, null, { status: 401, data: {} }),
    );
    await expect(get()).rejects.toThrow('Expired');
    expect(onEnded).toHaveBeenCalledTimes(1);
  });

  it('keeps the login when there is no connection', async () => {
    vi.spyOn(axios, 'post').mockRejectedValue(new AxiosError('Network Error'));
    await expect(get()).rejects.toThrow('We could not reach the server');
    expect(onEnded).not.toHaveBeenCalled();
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
  });

  it('sends no token with a public request', async () => {
    await expect(apiClient.get('/public')).rejects.toMatchObject({
      config: { headers: expect.not.objectContaining({ Authorization: 'Bearer old' }) },
    });
  });
});
