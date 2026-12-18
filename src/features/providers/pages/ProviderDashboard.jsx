import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useVehicles } from '@/hooks/useVehicles';
import { useBookings } from '@/hooks/useBookings';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { ProviderStats } from '../components/ProviderStats';
import { EarningsChart } from '../components/EarningsChart';
import { BookingRequests } from '../components/BookingRequests';

export function ProviderDashboard() {
  const { user } = useAuth();
  const { vehicles } = useVehicles();
  const { bookings, updateBookingStatus } = useBookings();

  const myVehicles = vehicles.filter((v) => (user?.role === 'admin' ? true : v.providerId === user?.id));
  const myBookings = bookings.filter((b) => (user?.role === 'admin' ? true : b.providerId === user?.id));

  return (
    <div>
      <DashboardHeader
        title="Provider Hub"
        subtitle={user?.companyName || 'Fleet Operations & Revenue Overview'}
        actions={
          <Link to="/vehicles/add" className="btn btn-primary btn-sm">
            <Plus size={16} /> Add Vehicle
          </Link>
        }
      />

      <ProviderStats vehicles={myVehicles} bookings={myBookings} />

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <EarningsChart />
        <div className="card card-body">
          <h3 style={{ marginBottom: '1rem' }}>Recent Booking Requests</h3>
          <BookingRequests
            bookings={myBookings.slice(0, 4)}
            onApprove={(id) => updateBookingStatus(id, 'confirmed')}
            onDecline={(id) => updateBookingStatus(id, 'cancelled')}
          />
        </div>
      </div>
    </div>
  );
}

export default ProviderDashboard;
