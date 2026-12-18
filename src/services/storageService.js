const STORAGE_PREFIX = 'driveease_';

export const storageService = {
  get(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
    } catch {
      // Ignore quota errors in restricted browsing modes
    }
  },

  remove(key) {
    try {
      window.localStorage.removeItem(`${STORAGE_PREFIX}${key}`);
    } catch {
      // Ignore storage errors
    }
  },

  clearAll() {
    try {
      Object.keys(window.localStorage)
        .filter((k) => k.startsWith(STORAGE_PREFIX))
        .forEach((k) => window.localStorage.removeItem(k));
    } catch {
      // Ignore storage errors
    }
  },
};
