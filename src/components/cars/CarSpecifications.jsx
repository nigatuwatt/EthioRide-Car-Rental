import { Briefcase, DoorOpen, Fuel, Gauge, Settings2, Users } from 'lucide-react';

export function CarSpecifications({ vehicle }) {
  const specs = [
    { icon: Users, label: 'Seats', value: `${vehicle.seats} Passengers` },
    { icon: DoorOpen, label: 'Doors', value: `${vehicle.doors || 4} Doors` },
    { icon: Settings2, label: 'Transmission', value: vehicle.transmission },
    { icon: Fuel, label: 'Fuel / Power', value: vehicle.fuelType },
    { icon: Briefcase, label: 'Luggage', value: `${vehicle.luggage || 3} Bags` },
    { icon: Gauge, label: 'Efficiency', value: vehicle.mileage || 'Unlimited mi' },
  ];

  return (
    <div className="grid grid-3" style={{ gap: '0.85rem' }}>
      {specs.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="card card-body"
          style={{ padding: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}
        >
          <div
            className="flex-center"
            style={{
              width: 38,
              height: 38,
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--color-primary-soft)',
              color: 'var(--color-primary)',
              flexShrink: 0,
            }}
          >
            <Icon size={18} />
          </div>
          <div>
            <p className="text-xs text-muted">{label}</p>
            <p className="text-sm font-semibold">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CarSpecifications;
