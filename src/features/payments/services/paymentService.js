import { storageService } from '@/services/storageService';
import { generateId } from '@/utils/formatUtils';

const PAYMENTS_KEY = 'payments';

const INITIAL_PAYMENTS = [
  {
    id: 'pay-9001',
    bookingId: 'bk-1001',
    invoiceNumber: 'INV-2026-1001',
    vehicleTitle: 'Tesla Model 3 Long Range',
    amount: 542.68,
    method: 'card',
    status: 'paid',
    paidAt: '2026-12-10T10:18:00Z',
  },
  {
    id: 'pay-9002',
    bookingId: 'bk-1002',
    invoiceNumber: 'INV-2026-1002',
    vehicleTitle: 'Porsche 911 Carrera',
    amount: 712.2,
    method: 'wallet',
    status: 'paid',
    paidAt: '2026-11-01T14:25:00Z',
  },
];

function ensurePayments() {
  const saved = storageService.get(PAYMENTS_KEY);
  if (saved && saved.length) return saved;
  storageService.set(PAYMENTS_KEY, INITIAL_PAYMENTS);
  return INITIAL_PAYMENTS;
}

export const paymentService = {
  getAll() {
    return ensurePayments();
  },

  recordPayment({ bookingId, invoiceNumber, vehicleTitle, amount, method }) {
    const list = ensurePayments();
    const record = {
      id: generateId('pay'),
      bookingId,
      invoiceNumber,
      vehicleTitle,
      amount,
      method,
      status: 'paid',
      paidAt: new Date().toISOString(),
    };
    const next = [record, ...list];
    storageService.set(PAYMENTS_KEY, next);
    return record;
  },
};
