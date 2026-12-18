import { generateId } from '@/utils/formatUtils';
import { storageService } from './storageService';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Booking Confirmed',
    message: 'Your Tesla Model 3 Long Range reservation (bk-1001) is ready for pickup.',
    type: 'success',
    read: false,
    createdAt: '2026-12-16T09:00:00Z',
  },
  {
    id: 'notif-2',
    title: 'Winter Loyalty Perk',
    message: 'Enjoy 10% off extended 7+ day SUV rentals through January.',
    type: 'info',
    read: false,
    createdAt: '2026-12-14T16:30:00Z',
  },
];

export const notificationService = {
  getAll() {
    const saved = storageService.get('notifications');
    if (saved) return saved;
    storageService.set('notifications', INITIAL_NOTIFICATIONS);
    return INITIAL_NOTIFICATIONS;
  },

  create(payload) {
    const current = this.getAll();
    const item = {
      id: generateId('notif'),
      read: false,
      createdAt: new Date().toISOString(),
      type: 'info',
      ...payload,
    };
    const next = [item, ...current];
    storageService.set('notifications', next);
    return item;
  },

  markRead(id) {
    const next = this.getAll().map((item) => (item.id === id ? { ...item, read: true } : item));
    storageService.set('notifications', next);
    return next;
  },

  markAllRead() {
    const next = this.getAll().map((item) => ({ ...item, read: true }));
    storageService.set('notifications', next);
    return next;
  },
};
