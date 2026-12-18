import { useVehicles } from '@/hooks/useVehicles';
import { useCurrency } from '@/context/CurrencyContext';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { DataTable } from '@/components/dashboard/DataTable';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';

export function ManageVehicles() {
  const { vehicles, updateVehicle, deleteVehicle } = useVehicles();
  const { formatPrice } = useCurrency();

  const columns = [
    {
      key: 'model',
      label: 'Vehicle',
      render: (row) => (
        <div>
          <p className="font-semibold text-sm">
            {row.make} {row.model}
          </p>
          <p className="text-xs text-muted">{row.providerName}</p>
        </div>
      ),
    },
    { key: 'location', label: 'City' },
    {
      key: 'pricePerDay',
      label: 'Rate',
      render: (row) => `${formatPrice(row.pricePerDay)}/day`,
    },
    {
      key: 'available',
      label: 'Status',
      render: (row) => (
        <Badge variant={row.available ? 'success' : 'warning'}>
          {row.available ? 'Available' : 'Paused'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      label: 'Moderation',
      render: (row) => (
        <div className="flex gap-1">
          <Button
            size="sm"
            variant="outline"
            onClick={() => updateVehicle(row.id, { available: !row.available })}
          >
            {row.available ? 'Pause' : 'Enable'}
          </Button>
          <Button size="sm" variant="danger" onClick={() => deleteVehicle(row.id)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <DashboardHeader title="Manage Vehicles" subtitle="Approve, pause, or remove fleet listings across the platform." />
      <DataTable columns={columns} rows={vehicles} />
    </div>
  );
}

export default ManageVehicles;
