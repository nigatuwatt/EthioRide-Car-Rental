import { Link } from 'react-router-dom';
import { locations } from '@/data/locations';

export function PartnersSection() {
  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-surface-muted)' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Top City Hubs</h2>
            <p className="text-muted">Convenient airport & downtown pickup lounges operated with our partners.</p>
          </div>
        </div>
        <div className="grid grid-4">
          {locations.map((loc) => (
            <Link
              key={loc.id}
              to={`/vehicles?location=${encodeURIComponent(loc.city)}`}
              className="card card-hover"
              style={{ overflow: 'hidden' }}
            >
              <img src={loc.image} alt={loc.city} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
              <div className="card-body">
                <h4>{loc.city}, {loc.state}</h4>
                <p className="text-xs text-muted">{loc.hub}</p>
                <p className="text-xs font-semibold" style={{ color: 'var(--color-primary)', marginTop: 6 }}>
                  {loc.availableCars} cars ready
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PartnersSection;
