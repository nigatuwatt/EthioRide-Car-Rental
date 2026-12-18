import { initialUsers } from '@/data/users';
import { storageService } from '@/services/storageService';
import { generateId } from '@/utils/formatUtils';

const USERS_KEY = 'users';
const CURRENT_USER_KEY = 'current_user';

function ensureUsers() {
  const saved = storageService.get(USERS_KEY);
  if (saved && saved.length) return saved;
  storageService.set(USERS_KEY, initialUsers);
  return initialUsers;
}

export const authService = {
  getUsers() {
    return ensureUsers();
  },

  getCurrentUser() {
    return storageService.get(CURRENT_USER_KEY, null);
  },

  login(email, password) {
    const users = ensureUsers();
    const match = users.find(
      (u) => u.email.toLowerCase() === String(email).trim().toLowerCase() && u.password === password
    );
    if (!match) {
      throw new Error('Invalid email or password. Try a demo account below.');
    }
    if (match.status === 'suspended') {
      throw new Error('This account has been suspended by an administrator.');
    }
    storageService.set(CURRENT_USER_KEY, match);
    return match;
  },

  register({ name, email, password, role = 'customer', phone = '', city = 'Addis Ababa, Ethiopia' }) {
    const users = ensureUsers();
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }
    const newUser = {
      id: generateId('usr'),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role,
      phone,
      city,
      avatar: role === 'provider' ? '/images/users/avatar-provider.svg' : '/images/users/avatar-customer.svg',
      status: 'active',
      joinedAt: new Date().toISOString().split('T')[0],
      favorites: [],
    };
    const next = [...users, newUser];
    storageService.set(USERS_KEY, next);
    storageService.set(CURRENT_USER_KEY, newUser);
    return newUser;
  },

  updateUser(userId, updates) {
    const users = ensureUsers();
    const next = users.map((u) => (u.id === userId ? { ...u, ...updates } : u));
    storageService.set(USERS_KEY, next);
    const current = this.getCurrentUser();
    if (current && current.id === userId) {
      const updatedCurrent = { ...current, ...updates };
      storageService.set(CURRENT_USER_KEY, updatedCurrent);
      return updatedCurrent;
    }
    return next.find((u) => u.id === userId);
  },

  logout() {
    storageService.remove(CURRENT_USER_KEY);
  },
};
