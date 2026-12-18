import { CarCard } from './CarCard';
import { EmptyState } from '@/components/common/EmptyState';

export function CarGrid({ vehicles = [], emptyTitle, emptyDescription, action }) {
  if (!vehicles.length) {
    return (
      <EmptyState
        title={emptyTitle || 'No vehicles match your search'}
        description={emptyDescription || 'Try widening your price range, city, or category filters.'}
        action={action}
      />
    );
  }

  return (
    <div className="grid grid-3">
      {vehicles.map((vehicle) => (
        <CarCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  );
}

export default CarGrid;
