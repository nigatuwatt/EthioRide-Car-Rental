import { CalendarCheck, CheckCircle2, CreditCard, Heart } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { useCurrency } from '@/context/CurrencyContext';

export function CustomerStats({ bookings = [], favoritesCount = 0 }) {
  const { formatPrice } = useCurrency();
  const activeCount = bookings.filter((b) => b.status === 'confirmed' || b.status === 'active').length;
  const completedCount = bookings.filter((b) => b.status === 'completed').length;
  const totalSpent = bookings
    .filter((b) => b.paymentStatus === 'paid')
    .reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

  return (
    <div className="grid grid-4" style={{ marginBottom: '1.5rem' }}>
      <StatCard title="Active Trips" value={activeCount} icon={CalendarCheck} tone="primary" />
      <StatCard title="Completed Trips" value={completedCount} icon={CheckCircle2} tone="success" />
      <StatCard title="Saved Vehicles" value={favoritesCount} icon={Heart} tone="warning" />
      <StatCard title="Total Spent" value={formatPrice(totalSpent)} icon={CreditCard} tone="info" />
    </div>
  );
}

export default CustomerStats;
