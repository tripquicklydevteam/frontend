export const REFERRAL_LENGTH = 8; // exactly 8 letters / numbers
export const RESEND_SECONDS = 30;

// Letters + numbers only, max 8. A pasted "tq-ab 1234" also fits.
export const cleanReferral = (value) =>
  value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, REFERRAL_LENGTH);
