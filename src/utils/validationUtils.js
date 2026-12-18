export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function isStrongPassword(password) {
  return String(password || '').length >= 6;
}

export function validateRequired(value, label = 'Field') {
  if (value === null || value === undefined || String(value).trim() === '') {
    return `${label} is required`;
  }
  return '';
}

export function validateBookingDates(startDate, endDate) {
  if (!startDate) return 'Pickup date is required';
  if (!endDate) return 'Return date is required';
  if (new Date(endDate) <= new Date(startDate)) {
    return 'Return date must be after pickup date';
  }
  return '';
}
