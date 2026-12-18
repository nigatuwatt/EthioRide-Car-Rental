import { Link, useNavigate, useParams } from 'react-router-dom';
import { useVehicles } from '@/hooks/useVehicles';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { VehicleForm } from '../components/VehicleForm';
import { EmptyState } from '@/components/common/EmptyState';

export function EditVehicle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getVehicleById, updateVehicle } = useVehicles();
  const vehicle = getVehicleById(id);

  if (!vehicle) {
    return (
      <EmptyState
        title="Vehicle not found"
        description="Unable to locate the requested vehicle."
        action={
          <Link to="/vehicles/my" className="btn btn-primary">
            Back to My Vehicles
          </Link>
        }
      />
    );
  }

  const handleUpdate = (payload) => {
    updateVehicle(vehicle.id, payload);
    navigate('/vehicles/my');
  };

  return (
    <div>
      <DashboardHeader
        title={`Edit ${vehicle.make} ${vehicle.model}`}
        subtitle="Update rates, specs, and booking availability."
      />
      <VehicleForm initialData={vehicle} onSubmit={handleUpdate} submitLabel="Save Changes" />
    </div>
  );
}

export default EditVehicle;
