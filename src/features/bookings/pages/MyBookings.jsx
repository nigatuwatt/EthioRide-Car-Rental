import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBookings } from '@/hooks/useBookings';
import { useAuth } from '@/hooks/useAuth';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { BookingCard } from '../components/BookingCard';
import { EmptyState } from '@/components/common/EmptyState';

export function MyBookings() {
  const { bookings, updateBookingStatus } = useBookings();
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');

  const userBookings = bookings.filter((b) => (user ? b.customerId === user.id || user.role === 'admin' : true));
  const filtered = filter === 'all' ? userBookings : userBookings.filter((b) => b.status === filter);

  return (
    <div className="container section">
      <DashboardHeader
        title="My Bookings"
        subtitle="Track upcoming pickups, active rentals, and completed trips."
        actions={
          <Link to="/vehicles" className="btn btn-primary btn-sm">
            Book Another Vehicle
          </Link>
        }
      />

      <div className="flex gap-1 flex-wrap" style={{ marginBottom: '1.25rem' }}>
        {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`btn btn-sm ${filter === tab ? 'btn-primary' : 'btn-outline'}`}
            style={{ textTransform: 'capitalize' }}
          >
            {tab}
          </button>
        ))}
      </div>

      {filtered.length ? (
        <div className="flex" style={{ flexDirection: 'column', gap: '1rem' }}>
          {filtered.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onCancel={(b) => updateBookingStatus(b.id, 'cancelled')}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No bookings found"
          description="You do not have any reservations in this status yet."
          action={
            <Link to="/vehicles" className="btn btn-primary">
              Explore Fleet
            </Link>
          }
        />
      )}
    </div>
  );
}

export default MyBookings;
