import { CheckCircle2 } from 'lucide-react';

export function CarFeatures({ features = [] }) {
  if (!features.length) return null;

  return (
    <div className="card card-body">
      <h3 style={{ marginBottom: '1rem' }}>Included Features</h3>
      <div className="grid grid-2" style={{ gap: '0.65rem' }}>
        {features.map((feature) => (
          <div key={feature} className="flex" style={{ alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle2 size={17} color="var(--color-success)" />
            <span className="text-sm">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CarFeatures;
