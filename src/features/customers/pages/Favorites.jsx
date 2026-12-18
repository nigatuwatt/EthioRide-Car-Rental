import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useVehicles } from '@/hooks/useVehicles';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { CarGrid } from '@/components/cars/CarGrid';

export function Favorites() {
  const { user } = useAuth();
  const { vehicles } = useVehicles();

  const favIds = user?.favorites || [];
  const favVehicles = vehicles.filter((v) => favIds.includes(v.id));

  return (
    <div>
      <DashboardHeader
        title="Saved Favorites"
        subtitle="Vehicles you bookmarked for quick comparison and checkout."
      />
      <CarGrid
        vehicles={favVehicles}
        emptyTitle="No favorite vehicles yet"
        emptyDescription="Tap the heart icon on any vehicle card to save it here."
        action={
          <Link to="/vehicles" className="btn btn-primary">
            Browse Fleet
          </Link>
        }
      />
    </div>
  );
}

export default Favorites;
