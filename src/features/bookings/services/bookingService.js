import { initialBookings } from '@/data/bookings';
import { storageService } from '@/services/storageService';
import { generateId } from '@/utils/formatUtils';

const BOOKINGS_KEY = 'bookings';

function ensureBookings() {
  const saved = storageService.get(BOOKINGS_KEY);
  if (saved && saved.length) return saved;
  storageService.set(BOOKINGS_KEY, initialBookings);
  return initialBookings;
}

export const bookingService = {
  getAll() {
    return ensureBookings();
  },

  getById(id) {
    return ensureBookings().find((b) => b.id === id) || null;
  },

  create(payload) {
    const bookings = ensureBookings();
    const item = {
      id: generateId('bk'),
      status: 'pending',
      paymentStatus: 'pending',
      invoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      ...payload,
    };
    const next = [item, ...bookings];
    storageService.set(BOOKINGS_KEY, next);
    return item;
  },

  update(id, updates) {
    const next = ensureBookings().map((b) => (b.id === id ? { ...b, ...updates } : b));
    storageService.set(BOOKINGS_KEY, next);
    return next.find((b) => b.id === id);
  },
};
