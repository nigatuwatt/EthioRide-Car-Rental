import { initialReviews } from '@/data/reviews';
import { storageService } from '@/services/storageService';
import { generateId } from '@/utils/formatUtils';

const REVIEWS_KEY = 'reviews';

function ensureReviews() {
  const saved = storageService.get(REVIEWS_KEY);
  if (saved && saved.length) return saved;
  storageService.set(REVIEWS_KEY, initialReviews);
  return initialReviews;
}

export const reviewService = {
  getAll() {
    return ensureReviews();
  },

  getByVehicle(vehicleId) {
    return ensureReviews().filter((r) => r.vehicleId === vehicleId && r.status !== 'hidden');
  },

  create({ vehicleId, userId, userName, rating, comment }) {
    const reviews = ensureReviews();
    const item = {
      id: generateId('rev'),
      vehicleId,
      userId,
      userName,
      rating: Number(rating),
      comment: comment.trim(),
      createdAt: new Date().toISOString().split('T')[0],
      status: 'published',
    };
    const next = [item, ...reviews];
    storageService.set(REVIEWS_KEY, next);
    return item;
  },

  updateStatus(id, status) {
    const next = ensureReviews().map((r) => (r.id === id ? { ...r, status } : r));
    storageService.set(REVIEWS_KEY, next);
    return next;
  },

  remove(id) {
    const next = ensureReviews().filter((r) => r.id !== id);
    storageService.set(REVIEWS_KEY, next);
    return next;
  },
};
