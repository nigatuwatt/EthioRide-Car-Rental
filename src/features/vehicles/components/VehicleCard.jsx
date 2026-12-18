import { Link } from 'react-router-dom';
import { Edit, Trash2 } from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { useCurrency } from '@/context/CurrencyContext';

export function VehicleCard({ vehicle, onToggleAvailability, onDelete }) {
  const { formatPrice } = useCurrency();

  return (
    <div className="card card-body flex" style={{ flexDirection: 'column', gap: '0.85rem' }}>
      <div className="flex-between" style={{ gap: '0.75rem', alignItems: 'flex-start' }}>
        <div className="flex" style={{ gap: '0.85rem', alignItems: 'center' }}>
          <img
            src={vehicle.image || '/images/placeholders/car-placeholder.svg'}
            alt={`${vehicle.make} ${vehicle.model}`}
            style={{ width: 84, height: 56, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
          />
          <div>
            <h4>
              {vehicle.make} {vehicle.model} ({vehicle.year})
            </h4>
            <p className="text-xs text-muted">
              {vehicle.location} • {vehicle.category} • {formatPrice(vehicle.pricePerDay)}/day
            </p>
          </div>
        </div>
        <Badge variant={vehicle.available ? 'success' : 'warning'}>
          {vehicle.available ? 'Available' : 'Unavailable'}
        </Badge>
      </div>

      <div className="flex gap-1 flex-wrap">
        <Link to={`/vehicles/edit/${vehicle.id}`} className="btn btn-outline btn-sm">
          <Edit size={14} /> Edit
        </Link>
        {onToggleAvailability && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onToggleAvailability(vehicle)}
          >
            {vehicle.available ? 'Mark Unavailable' : 'Mark Available'}
          </Button>
        )}
        {onDelete && (
          <Button variant="danger" size="sm" onClick={() => onDelete(vehicle.id)}>
            <Trash2 size={14} /> Remove
          </Button>
        )}
      </div>
    </div>
  );
}

export default VehicleCard;
