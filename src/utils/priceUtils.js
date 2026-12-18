import { CURRENCIES, INSURANCE_DAILY_RATE, SERVICE_FEE_RATE, TAX_RATE } from './constants';

export function convertPrice(amountUSD, currencyCode = 'USD') {
  const currency = CURRENCIES[currencyCode] || CURRENCIES.USD;
  return Number(amountUSD || 0) * currency.rate;
}

export function formatCurrency(amountUSD, currencyCode = 'USD') {
  const currency = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const converted = convertPrice(amountUSD, currencyCode);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.code,
    maximumFractionDigits: currency.code === 'JPY' ? 0 : 2,
  }).format(converted);
}

export function calculatePriceBreakdown({
  dailyRate = 0,
  days = 1,
  includeInsurance = true,
  discountRate = 0,
}) {
  const validDays = Math.max(1, Number(days) || 1);
  const baseSubtotal = Number(dailyRate) * validDays;
  const insuranceTotal = includeInsurance ? INSURANCE_DAILY_RATE * validDays : 0;
  const discount = baseSubtotal * discountRate;
  const taxableAmount = Math.max(0, baseSubtotal - discount + insuranceTotal);
  const serviceFee = Number((baseSubtotal * SERVICE_FEE_RATE).toFixed(2));
  const tax = Number((taxableAmount * TAX_RATE).toFixed(2));
  const total = Number((taxableAmount + serviceFee + tax).toFixed(2));

  return {
    days: validDays,
    dailyRate: Number(dailyRate),
    baseSubtotal,
    insuranceTotal,
    discount,
    serviceFee,
    tax,
    total,
  };
}
