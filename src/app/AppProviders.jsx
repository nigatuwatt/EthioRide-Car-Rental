import { X } from 'lucide-react';
import { ThemeProvider } from '@/context/ThemeContext';
import { CurrencyProvider } from '@/context/CurrencyContext';
import { NotificationProvider, useNotifications } from '@/context/NotificationContext';
import { AuthProvider } from '@/features/authentication/context/AuthContext';
import { VehicleProvider } from '@/features/vehicles/context/VehicleContext';
import { BookingProvider } from '@/features/bookings/context/BookingContext';

function ToastViewport() {
  const { toasts, removeToast } = useNotifications();
  if (!toasts.length) return null;

  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="toast-item"
          style={{
            borderLeftColor:
              toast.type === 'success'
                ? 'var(--color-success)'
                : toast.type === 'warning'
                  ? 'var(--color-warning)'
                  : toast.type === 'danger'
                    ? 'var(--color-danger)'
                    : 'var(--color-primary)',
          }}
        >
          <div>
            <p className="font-semibold text-sm">{toast.title}</p>
            {toast.message && <p className="text-xs text-muted">{toast.message}</p>}
          </div>
          <button
            type="button"
            onClick={() => removeToast(toast.id)}
            aria-label="Dismiss notification"
            className="btn btn-ghost btn-sm"
            style={{ padding: 2 }}
          >
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <CurrencyProvider>
        <NotificationProvider>
          <AuthProvider>
            <VehicleProvider>
              <BookingProvider>
                {children}
                <ToastViewport />
              </BookingProvider>
            </VehicleProvider>
          </AuthProvider>
        </NotificationProvider>
      </CurrencyProvider>
    </ThemeProvider>
  );
}

export default AppProviders;
