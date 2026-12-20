import { REFERRAL_LENGTH } from '@/features/auth';

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I: easy to read out

// DEMO ONLY: the same phone number always gives the same code. The real code comes from the API.
export function demoReferralCode(phone) {
  let hash = 2166136261;
  for (const char of phone) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  let code = 'TQ';
  while (code.length < REFERRAL_LENGTH) {
    code += CHARS[hash % CHARS.length];
    hash = Math.floor(hash / CHARS.length) || (hash ^ 0x9e3779b9) >>> 0;
  }
  return code;
}
