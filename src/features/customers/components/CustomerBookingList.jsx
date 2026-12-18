import { BookingCard } from '@/features/bookings/components/BookingCard';
import { EmptyState } from '@/components/common/EmptyState';
import { Link } from 'react-router-dom';

export function CustomerBookingList({ bookings = [], onCancel }) {
  if (!bookings.length) {
    return (
      <EmptyState
        title="No reservations yet"
        description="Browse our catalog to schedule your first trip."
        action={
          <Link to="/vehicles" className="btn btn-primary">
            Explore Vehicles
          </Link>
        }
      />
    );
  }

  return (
    <div className="flex" style={{ flexDirection: 'column', gap: '1rem' }}>
      {bookings.map((booking) => (
        <BookingCard key={booking.id} booking={booking} onCancel={onCancel} />
      ))}
    </div>
  );
}

export default CustomerBookingList;
