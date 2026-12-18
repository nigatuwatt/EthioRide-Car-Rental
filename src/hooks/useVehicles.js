import { useContext } from 'react';
import { VehicleContext } from '@/features/vehicles/context/VehicleContext';

export function useVehicles() {
  const ctx = useContext(VehicleContext);
  if (!ctx) throw new Error('useVehicles must be used within VehicleProvider');
  return ctx;
}
