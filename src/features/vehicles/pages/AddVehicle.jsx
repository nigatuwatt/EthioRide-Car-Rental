import { useNavigate } from 'react-router-dom';
import { useVehicles } from '@/hooks/useVehicles';
import { useAuth } from '@/hooks/useAuth';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { VehicleForm } from '../components/VehicleForm';

export function AddVehicle() {
  const { addVehicle } = useVehicles();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCreate = (payload) => {
    addVehicle({
      ...payload,
      providerId: user?.id || 'usr-provider-1',
      providerName: user?.companyName || user?.name || 'DriveEase Partner',
    });
    navigate('/vehicles/my');
  };

  return (
    <div>
      <DashboardHeader
        title="Add New Vehicle"
        subtitle="Publish a vehicle to the DriveEase rental marketplace."
      />
      <VehicleForm onSubmit={handleCreate} submitLabel="Publish Vehicle" />
    </div>
  );
}

export default AddVehicle;
