import { createContext, useState } from 'react';
import { bookingService } from '../services/bookingService';
import { useNotifications } from '@/context/NotificationContext';

export const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(() => bookingService.getAll());
  const { notify } = useNotifications();

  const getBookingById = (id) => bookings.find((b) => b.id === id) || null;

  const createBooking = (payload) => {
    const created = bookingService.create(payload);
    setBookings(bookingService.getAll());
    notify({
      title: 'Reservation Created',
      message: `Booking ${created.id} is ready for payment.`,
      type: 'info',
      persist: true,
    });
    return created;
  };

  const updateBookingStatus = (id, status, extra = {}) => {
    const updated = bookingService.update(id, { status, ...extra });
    setBookings(bookingService.getAll());
    notify({
      title: 'Booking Updated',
      message: `Booking ${id} marked as ${status}.`,
      type: status === 'cancelled' ? 'warning' : 'success',
      persist: true,
    });
    return updated;
  };

  const markBookingPaid = (id, paymentMethod) => {
    const updated = bookingService.update(id, {
      paymentStatus: 'paid',
      paymentMethod,
      status: 'confirmed',
    });
    setBookings(bookingService.getAll());
    notify({
      title: 'Payment Confirmed',
      message: `Payment received for booking ${id}.`,
      type: 'success',
      persist: true,
    });
    return updated;
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        getBookingById,
        createBooking,
        updateBookingStatus,
        markBookingPaid,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}
