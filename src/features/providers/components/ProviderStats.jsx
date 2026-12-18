import { Calendar, Car, DollarSign, Star } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { useCurrency } from '@/context/CurrencyContext';

export function ProviderStats({ vehicles = [], bookings = [] }) {
  const { formatPrice } = useCurrency();
  const earnings = bookings
    .filter((b) => b.status !== 'cancelled')
    .reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

  return (
    <div className="grid grid-4" style={{ marginBottom: '1.5rem' }}>
      <StatCard title="Fleet Size" value={vehicles.length} icon={Car} tone="primary" />
      <StatCard title="Total Bookings" value={bookings.length} icon={Calendar} tone="info" />
      <StatCard title="Gross Revenue" value={formatPrice(earnings)} icon={DollarSign} tone="success" />
      <StatCard title="Avg Rating" value="4.9 ★" icon={Star} tone="warning" />
    </div>
  );
}

export default ProviderStats;
