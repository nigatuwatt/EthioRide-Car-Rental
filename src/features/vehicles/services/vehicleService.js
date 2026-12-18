import { initialVehicles } from '@/data/vehicles';
import { storageService } from '@/services/storageService';
import { generateId } from '@/utils/formatUtils';

const VEHICLES_KEY = 'vehicles';

function ensureVehicles() {
  const saved = storageService.get(VEHICLES_KEY);
  if (saved && saved.length) return saved;
  storageService.set(VEHICLES_KEY, initialVehicles);
  return initialVehicles;
}

export const vehicleService = {
  getAll() {
    return ensureVehicles();
  },

  getById(id) {
    return ensureVehicles().find((v) => v.id === id) || null;
  },

  create(payload) {
    const vehicles = ensureVehicles();
    const created = {
      id: generateId('veh'),
      rating: 4.8,
      reviewCount: 0,
      featured: false,
      available: true,
      status: 'approved',
      image: '/images/placeholders/car-placeholder.svg',
      gallery: ['/images/placeholders/car-placeholder.svg'],
      features: ['Bluetooth', 'Backup Camera', 'Keyless Entry'],
      ...payload,
    };
    const next = [created, ...vehicles];
    storageService.set(VEHICLES_KEY, next);
    return created;
  },

  update(id, updates) {
    const next = ensureVehicles().map((v) => (v.id === id ? { ...v, ...updates } : v));
    storageService.set(VEHICLES_KEY, next);
    return next.find((v) => v.id === id);
  },

  remove(id) {
    const next = ensureVehicles().filter((v) => v.id !== id);
    storageService.set(VEHICLES_KEY, next);
    return next;
  },
};
