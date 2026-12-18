import { Calendar, Car, DollarSign, Users } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { useCurrency } from '@/context/CurrencyContext';

export function AdminStats({ usersCount = 0, vehiclesCount = 0, bookings = [] }) {
  const { formatPrice } = useCurrency();
  const gmv = bookings
    .filter((b) => b.status !== 'cancelled')
    .reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

  return (
    <div className="grid grid-4" style={{ marginBottom: '1.5rem' }}>
      <StatCard title="Registered Users" value={usersCount} icon={Users} tone="primary" />
      <StatCard title="Active Vehicles" value={vehiclesCount} icon={Car} tone="info" />
      <StatCard title="Total Bookings" value={bookings.length} icon={Calendar} tone="warning" />
      <StatCard title="Platform Volume" value={formatPrice(gmv)} icon={DollarSign} tone="success" />
    </div>
  );
}

export default AdminStats;
