import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useBookings } from '@/hooks/useBookings';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { CustomerStats } from '../components/CustomerStats';
import { CustomerBookingList } from '../components/CustomerBookingList';

export function CustomerDashboard() {
  const { user } = useAuth();
  const { bookings, updateBookingStatus } = useBookings();

  const myBookings = bookings.filter((b) => (user ? b.customerId === user.id : true));

  return (
    <div>
      <DashboardHeader
        title={`Welcome back, ${user?.name?.split(' ')[0] || 'Driver'}`}
        subtitle="Manage your reservations, favorite vehicles, and account preferences."
        actions={
          <Link to="/vehicles" className="btn btn-primary btn-sm">
            Book a Vehicle
          </Link>
        }
      />

      <CustomerStats bookings={myBookings} favoritesCount={user?.favorites?.length || 0} />

      <h3 style={{ marginBottom: '1rem' }}>Recent Reservations</h3>
      <CustomerBookingList
        bookings={myBookings.slice(0, 5)}
        onCancel={(b) => updateBookingStatus(b.id, 'cancelled')}
      />
    </div>
  );
}

export default CustomerDashboard;
