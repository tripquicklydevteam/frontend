import { beforeEach, describe, expect, it, vi } from 'vitest';
import apiClient from '@/services/api/apiClient';
import { authApi } from '../api/authApi';

vi.mock('@/services/api/apiClient', () => ({ default: { post: vi.fn() } }));

const sms = { data: { data: { otpRequired: true, codeLength: 6, resendIn: 60 } } };
const tokens = {
  accessToken: 'a1',
  refreshToken: 'r1',
  customer: { phone: '+91 98765 43210', firstName: 'Ravi' },
};
const fail = (status, message) =>
  Object.assign(new Error(message), { response: { status } });

// answers: { 'login/otp': answer or Error }
const answer = (answers) =>
  apiClient.post.mockImplementation(async (url) => {
    const found = answers[url.split('/customer/')[1] ?? url.split('/v1/')[1]];
    if (found instanceof Error) throw found;
    return found;
  });
const urls = () => apiClient.post.mock.calls.map(([url]) => url.split('/v1/')[1]);

describe('authApi', () => {
  beforeEach(() => {
    apiClient.post.mockReset();
  });

  it('asks for a login code and registers a new number', async () => {
    answer({ 'login/otp': sms, register: sms });
    expect(await authApi.sendOtp({ phone: '9876543210' })).toEqual({
      codeLength: 6,
      resendIn: 60,
    });
    expect(urls()).toEqual(['customer/login/otp', 'customer/register']);
  });

  it('still works when register says the number has an account', async () => {
    answer({ 'login/otp': sms, register: fail(409, 'exists') });
    expect((await authApi.sendOtp({ phone: '9876543210' })).codeLength).toBe(6);
  });

  it('sends no OTP when the referral code is wrong', async () => {
    answer({ 'referrals/validate': fail(422, 'not valid') });
    await expect(
      authApi.sendOtp({ phone: '9876543210', referralCode: 'TQR6MWH2' }),
    ).rejects.toThrow('not valid');
    expect(apiClient.post.mock.calls).toHaveLength(1);
    expect(apiClient.post.mock.calls[0][1].code).toBe('TQ-R6MWH2');
  });

  it('logs in an old customer', async () => {
    answer({ 'login/verify': { data: { data: tokens } } });
    expect(await authApi.verifyOtp({ phone: '9876543210', otp: '123456' })).toEqual({
      user: { phone: '9876543210', firstName: 'Ravi' },
      accessToken: 'a1',
      refreshToken: 'r1',
    });
  });

  it('logs in a new customer with the register code', async () => {
    answer({
      'login/verify': fail(422, 'wrong code'),
      'register/verify': { data: { data: tokens } },
    });
    const { accessToken } = await authApi.verifyOtp({ phone: '9876543210', otp: '1' });
    expect(accessToken).toBe('a1');
  });

  it('gives the message of the API for a wrong code', async () => {
    answer({
      'login/verify': fail(422, 'wrong code'),
      'register/verify': fail(422, 'other'),
    });
    await expect(authApi.verifyOtp({ phone: '1', otp: '1' })).rejects.toThrow(
      'wrong code',
    );
  });

  it('does not try the second call when the server has a problem', async () => {
    answer({ 'login/verify': fail(500, 'down') });
    await expect(authApi.verifyOtp({ phone: '1', otp: '1' })).rejects.toThrow('down');
    expect(apiClient.post).toHaveBeenCalledTimes(1);
  });
});
