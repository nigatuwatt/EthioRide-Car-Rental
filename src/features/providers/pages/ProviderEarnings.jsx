import { useAuth } from '@/hooks/useAuth';
import { useBookings } from '@/hooks/useBookings';
import { useCurrency } from '@/context/CurrencyContext';
import { formatDate } from '@/utils/dateUtils';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { EarningsChart } from '../components/EarningsChart';
import { DataTable } from '@/components/dashboard/DataTable';
import { BookingStatus } from '@/features/bookings/components/BookingStatus';

export function ProviderEarnings() {
  const { user } = useAuth();
  const { bookings } = useBookings();
  const { formatPrice } = useCurrency();

  const myBookings = bookings.filter((b) => (user?.role === 'admin' ? true : b.providerId === user?.id));

  const columns = [
    { key: 'invoiceNumber', label: 'Invoice' },
    { key: 'vehicleTitle', label: 'Vehicle' },
    { key: 'customerName', label: 'Renter' },
    {
      key: 'totalPrice',
      label: 'Payout',
      render: (row) => <span className="font-semibold">{formatPrice(row.totalPrice * 0.9)}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <BookingStatus status={row.status} />,
    },
    {
      key: 'createdAt',
      label: 'Date',
      render: (row) => formatDate(row.createdAt),
    },
  ];

  return (
    <div className="flex" style={{ flexDirection: 'column', gap: '1.5rem' }}>
      <DashboardHeader
        title="Earnings & Payouts"
        subtitle="Track net payouts (90% host share) and monthly performance."
      />
      <EarningsChart />
      <DataTable columns={columns} rows={myBookings} emptyTitle="No payouts recorded yet" />
    </div>
  );
}

export default ProviderEarnings;
