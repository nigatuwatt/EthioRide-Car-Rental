import { useAuth } from '@/hooks/useAuth';
import { useBookings } from '@/hooks/useBookings';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { BookingRequests } from '../components/BookingRequests';

export function ProviderBookings() {
  const { user } = useAuth();
  const { bookings, updateBookingStatus } = useBookings();

  const myBookings = bookings.filter((b) => (user?.role === 'admin' ? true : b.providerId === user?.id));

  return (
    <div>
      <DashboardHeader
        title="Provider Bookings"
        subtitle="Review, approve, or decline reservations across your fleet."
      />
      <BookingRequests
        bookings={myBookings}
        onApprove={(id) => updateBookingStatus(id, 'confirmed')}
        onDecline={(id) => updateBookingStatus(id, 'cancelled')}
      />
    </div>
  );
}

export default ProviderBookings;
