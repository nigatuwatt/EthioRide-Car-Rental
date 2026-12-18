import { CalendarCheck, CheckCircle2, XCircle } from 'lucide-react';
import { Badge } from '@/components/common/Badge';

export function VehicleAvailability({ vehicle }) {
  return (
    <div className="card card-body flex" style={{ flexDirection: 'column', gap: '0.65rem' }}>
      <div className="flex-between">
        <span className="flex font-semibold text-sm" style={{ alignItems: 'center', gap: '0.45rem' }}>
          <CalendarCheck size={17} color="var(--color-primary)" />
          Availability Status
        </span>
        <Badge variant={vehicle.available ? 'success' : 'danger'}>
          {vehicle.available ? 'Instant Booking Open' : 'Temporarily Booked'}
        </Badge>
      </div>
      <div className="flex text-xs text-muted" style={{ alignItems: 'center', gap: '0.45rem' }}>
        {vehicle.available ? (
          <>
            <CheckCircle2 size={15} color="var(--color-success)" />
            <span>Free cancellation up to 24 hours before pickup in {vehicle.location}.</span>
          </>
        ) : (
          <>
            <XCircle size={15} color="var(--color-danger)" />
            <span>Check back soon or pick another vehicle in {vehicle.location}.</span>
          </>
        )}
      </div>
    </div>
  );
}

export default VehicleAvailability;
