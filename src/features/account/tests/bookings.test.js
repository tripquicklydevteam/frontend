import { describe, expect, it } from 'vitest';
import { SAMPLE_BOOKINGS } from '../data/sampleBookings';
import { nextPart, paidAmount, partAmount, partDueDate, PARTS } from '../utils/bookings';
import { demoReferralCode } from '../utils/referralCode';

const [kashmir, andaman] = SAMPLE_BOOKINGS.holiday;

describe('part payments', () => {
  it('always adds up to the total, also with odd amounts', () => {
    [96000, 100001, 99999, 3].forEach((total) => {
      const sum = PARTS.reduce((all, _, i) => all + partAmount({ total }, i), 0);
      expect(sum).toBe(total);
    });
  });

  it('knows what is paid and what is next', () => {
    expect(paidAmount(kashmir)).toBe(48000);
    expect(paidAmount(kashmir, 0)).toBe(24000);
    expect(nextPart(kashmir)).toBe(2);
    expect(nextPart(andaman)).toBe(-1);
  });

  it('counts the due date back from the journey date', () => {
    const due = partDueDate(kashmir, 3);
    expect([due.getFullYear(), due.getMonth() + 1, due.getDate()]).toEqual([2027, 3, 13]);
  });
});

describe('demoReferralCode', () => {
  it('gives 8 letters or numbers, the same for the same phone', () => {
    const code = demoReferralCode('9876543210');
    expect(code).toMatch(/^[A-Z0-9]{8}$/);
    expect(demoReferralCode('9876543210')).toBe(code);
    expect(demoReferralCode('9876543211')).not.toBe(code);
  });
});
