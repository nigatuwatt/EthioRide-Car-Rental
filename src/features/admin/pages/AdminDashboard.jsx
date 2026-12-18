import { useAuth } from '@/hooks/useAuth';
import { useVehicles } from '@/hooks/useVehicles';
import { useBookings } from '@/hooks/useBookings';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { ActivityList } from '@/components/dashboard/ActivityList';
import { AdminStats } from '../components/AdminStats';
import { ReportsChart } from '../components/ReportsChart';

export function AdminDashboard() {
  const { users } = useAuth();
  const { vehicles } = useVehicles();
  const { bookings } = useBookings();

  const recentActivity = bookings.slice(0, 5).map((b) => ({
    id: b.id,
    title: `${b.customerName} booked ${b.vehicleTitle}`,
    createdAt: b.createdAt,
    badge: b.status,
    variant: b.status === 'cancelled' ? 'danger' : 'primary',
  }));

  return (
    <div>
      <DashboardHeader
        title="Admin Console"
        subtitle="Platform-wide fleet health, bookings, user moderation, and analytics."
      />

      <AdminStats usersCount={users.length} vehiclesCount={vehicles.length} bookings={bookings} />

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <ReportsChart />
        <div className="card card-body">
          <h3 style={{ marginBottom: '1rem' }}>Recent Platform Activity</h3>
          <ActivityList items={recentActivity} />
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
