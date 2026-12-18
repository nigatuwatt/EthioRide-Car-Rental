import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useBookings } from '@/hooks/useBookings';
import { useVehicles } from '@/hooks/useVehicles';
import { BookingSummary } from '@/components/booking/BookingSummary';
import { BookingTimeline } from '../components/BookingTimeline';
import { BookingCancellation } from '../components/BookingCancellation';
import { BookingStatus } from '../components/BookingStatus';
import { EmptyState } from '@/components/common/EmptyState';

export function BookingDetails() {
  const { id } = useParams();
  const { getBookingById, updateBookingStatus } = useBookings();
  const { getVehicleById } = useVehicles();
  const booking = getBookingById(id);

  if (!booking) {
    return (
      <div className="container section">
        <EmptyState
          title="Booking not found"
          action={
            <Link to="/bookings" className="btn btn-primary">
              Back to My Bookings
            </Link>
          }
        />
      </div>
    );
  }

  const vehicle = getVehicleById(booking.vehicleId);

  return (
    <div className="container section">
      <Link to="/bookings" className="btn btn-ghost btn-sm" style={{ marginBottom: '1rem' }}>
        <ArrowLeft size={16} /> Back to My Bookings
      </Link>

      <div className="flex-between flex-wrap" style={{ marginBottom: '1.5rem' }}>
        <div>
          <h1>Booking {booking.id}</h1>
          <p className="text-sm text-muted">Invoice #{booking.invoiceNumber}</p>
        </div>
        <div className="flex gap-1" style={{ alignItems: 'center' }}>
          <BookingStatus status={booking.status} />
          {booking.paymentStatus !== 'paid' && booking.status !== 'cancelled' && (
            <Link to={`/payment/${booking.id}`} className="btn btn-primary btn-sm">
              Pay Now
            </Link>
          )}
          <BookingCancellation
            booking={booking}
            onConfirmCancel={(bookingId) => updateBookingStatus(bookingId, 'cancelled')}
          />
        </div>
      </div>

      <div className="flex" style={{ flexDirection: 'column', gap: '1.25rem' }}>
        <BookingTimeline status={booking.status} />
        <BookingSummary booking={booking} vehicle={vehicle} />
      </div>
    </div>
  );
}

export default BookingDetails;
