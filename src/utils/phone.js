export const isValidPhone = (value) => /^[6-9]\d{9}$/.test(value);

// Digits only, max 10. A pasted "+91 98765 43210" or "098765 43210" becomes the 10-digit number.
export function cleanPhone(value) {
  let digits = String(value ?? '').replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length > 10 && digits.startsWith('0')) digits = digits.slice(1);
  return digits.slice(0, 10);
}

// "9876543210" -> "+91 98765 43210" (or without +91)
export function formatPhone(phone = '', withCode = true) {
  const text = `${phone.slice(0, 5)} ${phone.slice(5)}`;
  return withCode ? `+91 ${text}` : text;
}
