import { createContext, useCallback, useContext, useState } from 'react';
import { notificationService } from '@/services/notificationService';
import { generateId } from '@/utils/formatUtils';

export const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(() => notificationService.getAll());
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    ({ title, message, type = 'info', persist = false }) => {
      const id = generateId('toast');
      setToasts((prev) => [...prev, { id, title, message, type }]);
      setTimeout(() => removeToast(id), 4200);

      if (persist) {
        const created = notificationService.create({ title, message, type });
        setNotifications((prev) => [created, ...prev]);
      }
    },
    [removeToast]
  );

  const markAsRead = useCallback((id) => {
    setNotifications(notificationService.markRead(id));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(notificationService.markAllRead());
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        toasts,
        notify,
        removeToast,
        markAsRead,
        markAllAsRead,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider');
  return ctx;
}
