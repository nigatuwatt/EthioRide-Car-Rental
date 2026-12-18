import { useBookings } from '@/hooks/useBookings';
import { useCurrency } from '@/context/CurrencyContext';
import { formatDate } from '@/utils/dateUtils';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { DataTable } from '@/components/dashboard/DataTable';
import { BookingStatus } from '@/features/bookings/components/BookingStatus';
import { Button } from '@/components/common/Button';

export function ManageBookings() {
  const { bookings, updateBookingStatus } = useBookings();
  const { formatPrice } = useCurrency();

  const columns = [
    { key: 'id', label: 'Ref' },
    { key: 'vehicleTitle', label: 'Vehicle' },
    { key: 'customerName', label: 'Customer' },
    {
      key: 'dates',
      label: 'Dates',
      render: (row) => `${formatDate(row.startDate)} → ${formatDate(row.endDate)}`,
    },
    {
      key: 'totalPrice',
      label: 'Total',
      render: (row) => formatPrice(row.totalPrice),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <BookingStatus status={row.status} />,
    },
    {
      key: 'actions',
      label: 'Action',
      render: (row) => (
        <div className="flex gap-1">
          {row.status === 'pending' && (
            <Button size="sm" onClick={() => updateBookingStatus(row.id, 'confirmed')}>
              Confirm
            </Button>
          )}
          {row.status !== 'completed' && row.status !== 'cancelled' && (
            <Button size="sm" variant="outline" onClick={() => updateBookingStatus(row.id, 'completed')}>
              Complete
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <DashboardHeader title="Manage Bookings" subtitle="Monitor and intervene in active marketplace reservations." />
      <DataTable columns={columns} rows={bookings} />
    </div>
  );
}

export default ManageBookings;
