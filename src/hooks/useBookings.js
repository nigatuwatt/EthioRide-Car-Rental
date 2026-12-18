import { useContext } from 'react';
import { BookingContext } from '@/features/bookings/context/BookingContext';

export function useBookings() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBookings must be used within BookingProvider');
  return ctx;
}
