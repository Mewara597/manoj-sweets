// Validation for the enquiry form. Kept separate so it is easy to test and reuse.

// Accepts Indian mobile/landline-style numbers written with spaces, dashes,
// brackets, a leading 0 or a +91 / 91 country code.
// e.g. "98765 43210", "+91-70871 07370", "0164-2212345"
export function normalisePhone(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

export function isValidPhone(value) {
  if (/[^\d\s()+-]/.test(value)) return false; // letters or symbols
  return normalisePhone(value).length === 10;
}

// Basic structural check: something@domain.tld, no spaces.
export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(value);
}

export function validateEnquiry(v) {
  const errors = {};
  const name = v.name.trim();
  const phone = v.phone.trim();
  const email = v.email.trim();
  const message = v.message.trim();

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters.';

  if (!phone) errors.phone = 'Please enter your contact number.';
  else if (!isValidPhone(phone)) errors.phone = 'Enter a valid 10-digit phone number, e.g. 98765 43210 or +91 98765 43210.';

  if (!email) errors.email = 'Please enter your email address.';
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address, e.g. name@example.com.';

  if (!message) errors.message = 'Please tell us what you would like to order or ask.';
  else if (message.length < 10) errors.message = 'Please add a little more detail (at least 10 characters).';

  return errors;
}
