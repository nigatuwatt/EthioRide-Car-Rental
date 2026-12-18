import { createContext, useState } from 'react';
import { authService } from '../services/authService';
import { useNotifications } from '@/context/NotificationContext';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const [users, setUsers] = useState(() => authService.getUsers());
  const { notify } = useNotifications();

  const login = (email, password) => {
    const loggedIn = authService.login(email, password);
    setUser(loggedIn);
    notify({ title: 'Welcome back', message: `Signed in as ${loggedIn.name}`, type: 'success' });
    return loggedIn;
  };

  const register = (payload) => {
    const created = authService.register(payload);
    setUser(created);
    setUsers(authService.getUsers());
    notify({ title: 'Account Created', message: `Welcome to DriveEase, ${created.name}!`, type: 'success' });
    return created;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    notify({ title: 'Signed Out', message: 'You have been logged out safely.' });
  };

  const updateProfile = (updates) => {
    if (!user) return null;
    const updated = authService.updateUser(user.id, updates);
    setUser(updated);
    setUsers(authService.getUsers());
    notify({ title: 'Profile Updated', message: 'Your account details were saved.', type: 'success' });
    return updated;
  };

  const updateAnyUser = (userId, updates) => {
    const updated = authService.updateUser(userId, updates);
    setUsers(authService.getUsers());
    if (user && user.id === userId) setUser(updated);
    return updated;
  };

  const toggleFavorite = (vehicleId) => {
    if (!user) {
      notify({ title: 'Sign in required', message: 'Log in to save favorite vehicles.', type: 'warning' });
      return;
    }
    const existing = user.favorites || [];
    const nextFavs = existing.includes(vehicleId)
      ? existing.filter((id) => id !== vehicleId)
      : [...existing, vehicleId];
    const updated = authService.updateUser(user.id, { favorites: nextFavs });
    setUser(updated);
    setUsers(authService.getUsers());
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        updateProfile,
        updateAnyUser,
        toggleFavorite,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
