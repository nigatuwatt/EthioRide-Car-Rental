export const APP_NAME = 'DriveEase';

export const USER_ROLES = {
  CUSTOMER: 'customer',
  PROVIDER: 'provider',
  ADMIN: 'admin',
};

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', description: 'Visa, Mastercard, Amex' },
  { id: 'wallet', label: 'Digital Wallet', description: 'Apple Pay / Google Pay' },
  { id: 'bank', label: 'Instant Bank Transfer', description: 'ACH / Wire Settlement' },
];

export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1 },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92 },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79 },
  JPY: { code: 'JPY', symbol: '¥', rate: 152 },
};

export const TRANSMISSION_TYPES = ['Automatic', 'Manual'];
export const FUEL_TYPES = ['Electric', 'Hybrid', 'Petrol', 'Diesel'];

export const SERVICE_FEE_RATE = 0.08;
export const TAX_RATE = 0.1;
export const INSURANCE_DAILY_RATE = 18;
