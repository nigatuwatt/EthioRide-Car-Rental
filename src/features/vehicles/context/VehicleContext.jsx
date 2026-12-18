import { createContext, useState } from 'react';
import { vehicleService } from '../services/vehicleService';
import { useNotifications } from '@/context/NotificationContext';

export const VehicleContext = createContext(null);

export function VehicleProvider({ children }) {
  const [vehicles, setVehicles] = useState(() => vehicleService.getAll());
  const { notify } = useNotifications();

  const getVehicleById = (id) => vehicles.find((v) => v.id === id) || null;

  const addVehicle = (payload) => {
    const created = vehicleService.create(payload);
    setVehicles(vehicleService.getAll());
    notify({
      title: 'Vehicle Listed',
      message: `${created.make} ${created.model} added to the fleet.`,
      type: 'success',
    });
    return created;
  };

  const updateVehicle = (id, updates) => {
    const updated = vehicleService.update(id, updates);
    setVehicles(vehicleService.getAll());
    notify({
      title: 'Vehicle Updated',
      message: `${updated?.make || 'Vehicle'} details saved.`,
      type: 'success',
    });
    return updated;
  };

  const deleteVehicle = (id) => {
    vehicleService.remove(id);
    setVehicles(vehicleService.getAll());
    notify({ title: 'Vehicle Removed', message: 'Listing deleted from catalog.' });
  };

  return (
    <VehicleContext.Provider
      value={{
        vehicles,
        getVehicleById,
        addVehicle,
        updateVehicle,
        deleteVehicle,
      }}
    >
      {children}
    </VehicleContext.Provider>
  );
}
