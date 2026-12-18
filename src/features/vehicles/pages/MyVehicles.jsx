import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useVehicles } from '@/hooks/useVehicles';
import { useAuth } from '@/hooks/useAuth';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { VehicleList } from '../components/VehicleList';

export function MyVehicles() {
  const { vehicles, updateVehicle, deleteVehicle } = useVehicles();
  const { user } = useAuth();

  const myFleet = user?.role === 'admin'
    ? vehicles
    : vehicles.filter((v) => v.providerId === user?.id);

  return (
    <div>
      <DashboardHeader
        title="My Fleet Vehicles"
        subtitle="Manage availability, pricing, and details across your listings."
        actions={
          <Link to="/vehicles/add" className="btn btn-primary">
            <Plus size={17} /> Add Vehicle
          </Link>
        }
      />
      <VehicleList
        vehicles={myFleet}
        onToggleAvailability={(veh) => updateVehicle(veh.id, { available: !veh.available })}
        onDelete={deleteVehicle}
      />
    </div>
  );
}

export default MyVehicles;
