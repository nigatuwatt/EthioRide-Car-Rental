import { Link } from 'react-router-dom';
import { Fuel, Heart, MapPin, Settings2, Star, Users } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';
import { useAuth } from '@/hooks/useAuth';
import { Badge } from '@/components/common/Badge';
import { formatRating } from '@/utils/formatUtils';

export function CarCard({ vehicle }) {
  const { formatPrice } = useCurrency();
  const { user, toggleFavorite } = useAuth();
  const isFavorited = user?.favorites?.includes(vehicle.id);

  return (
    <article className="card card-hover" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'relative', aspectRatio: '16 / 10', backgroundColor: 'var(--bg-surface-muted)' }}>
        <Link to={`/vehicles/${vehicle.id}`}>
          <img
            src={vehicle.image || '/images/placeholders/car-placeholder.svg'}
            alt={`${vehicle.make} ${vehicle.model}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Link>
        <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: '0.4rem' }}>
          <Badge variant="primary">{vehicle.category}</Badge>
          {!vehicle.available && <Badge variant="danger">Booked</Badge>}
        </div>
        <button
          type="button"
          aria-label="Toggle favorite"
          onClick={() => toggleFavorite?.(vehicle.id)}
          style={{
            position: 'absolute',
            top: 10,
            right: 10,
            width: 34,
            height: 34,
            borderRadius: '9999px',
            backgroundColor: 'rgba(15, 23, 42, 0.55)',
            color: isFavorited ? '#f43f5e' : '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Heart size={17} fill={isFavorited ? '#f43f5e' : 'none'} />
        </button>
      </div>

      <div className="card-body" style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '0.75rem' }}>
        <div className="flex-between" style={{ alignItems: 'flex-start' }}>
          <div>
            <Link to={`/vehicles/${vehicle.id}`}>
              <h3 style={{ fontSize: '1.08rem' }}>
                {vehicle.make} {vehicle.model}
              </h3>
            </Link>
            <p className="text-xs text-muted flex" style={{ alignItems: 'center', gap: '0.3rem', marginTop: 2 }}>
              <MapPin size={13} />
              <span>{vehicle.location} • {vehicle.year}</span>
            </p>
          </div>
          <div className="flex" style={{ alignItems: 'center', gap: '0.25rem', fontWeight: 600, fontSize: '0.88rem' }}>
            <Star size={15} fill="#f59e0b" color="#f59e0b" />
            <span>{formatRating(vehicle.rating)}</span>
          </div>
        </div>

        <div
          className="flex flex-wrap text-xs text-muted"
          style={{ gap: '0.75rem', paddingBlock: '0.5rem', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}
        >
          <span className="flex" style={{ alignItems: 'center', gap: '0.3rem' }}>
            <Users size={14} /> {vehicle.seats} seats
          </span>
          <span className="flex" style={{ alignItems: 'center', gap: '0.3rem' }}>
            <Settings2 size={14} /> {vehicle.transmission}
          </span>
          <span className="flex" style={{ alignItems: 'center', gap: '0.3rem' }}>
            <Fuel size={14} /> {vehicle.fuelType}
          </span>
        </div>

        <div className="flex-between" style={{ marginTop: 'auto' }}>
          <div>
            <span className="font-bold text-lg">{formatPrice(vehicle.pricePerDay)}</span>
            <span className="text-xs text-muted"> / day</span>
          </div>
          <Link to={`/vehicles/${vehicle.id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default CarCard;
