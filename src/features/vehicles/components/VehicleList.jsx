import { EmptyState } from '@/components/common/EmptyState';
import { VehicleCard } from './VehicleCard';

export function VehicleList({ vehicles = [], onToggleAvailability, onDelete }) {
  if (!vehicles.length) {
    return (
      <EmptyState
        title="No vehicles in your fleet"
        description="Add your first vehicle listing to start receiving customer bookings."
      />
    );
  }

  return (
    <div className="grid grid-2">
      {vehicles.map((vehicle) => (
        <VehicleCard
          key={vehicle.id}
          vehicle={vehicle}
          onToggleAvailability={onToggleAvailability}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default VehicleList;
