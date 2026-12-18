import { Link, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useBookings } from '@/hooks/useBookings';
import { BookingSummary } from '@/components/booking/BookingSummary';
import { EmptyState } from '@/components/common/EmptyState';

export function BookingConfirmation() {
  const { bookingId } = useParams();
  const { getBookingById } = useBookings();
  const booking = getBookingById(bookingId);

  if (!booking) {
    return (
      <div className="container section">
        <EmptyState
          title="Booking reference not found"
          action={
            <Link to="/bookings" className="btn btn-primary">
              View My Bookings
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container section" style={{ maxWidth: 720 }}>
      <div className="card card-body flex-center" style={{ flexDirection: 'column', textAlign: 'center', gap: '0.85rem', marginBottom: '1.5rem' }}>
        <CheckCircle2 size={48} color="var(--color-success)" />
        <h1>Booking Confirmed!</h1>
        <p className="text-muted">
          Reservation <strong>{booking.id}</strong> is locked in. Digital pickup pass and invoice{' '}
          <strong>{booking.invoiceNumber}</strong> are ready.
        </p>
        <div className="flex gap-1 flex-wrap" style={{ marginTop: '0.5rem' }}>
          <Link to={`/bookings/${booking.id}`} className="btn btn-primary">
            Manage Booking
          </Link>
          <Link to="/vehicles" className="btn btn-outline">
            Browse More Cars
          </Link>
        </div>
      </div>

      <BookingSummary booking={booking} />
    </div>
  );
}

export default BookingConfirmation;
