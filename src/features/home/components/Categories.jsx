import { Link } from 'react-router-dom';
import { Car, Crown, Gauge, Leaf, Shield, Zap } from 'lucide-react';
import { categories } from '@/data/categories';

const ICONS = { Zap, Crown, Shield, Car, Gauge, Leaf };

export function Categories() {
  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-surface-muted)' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Browse by Category</h2>
            <p className="text-muted">Choose the drive style tailored to your itinerary.</p>
          </div>
        </div>

        <div className="grid grid-3">
          {categories.map((cat) => {
            const Icon = ICONS[cat.icon] || Car;
            return (
              <Link
                key={cat.id}
                to={`/vehicles?category=${encodeURIComponent(cat.name)}`}
                className="card card-hover card-body flex"
                style={{ alignItems: 'center', gap: '1rem' }}
              >
                <div
                  className="flex-center"
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--color-primary-soft)',
                    color: 'var(--color-primary)',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={22} />
                </div>
                <div>
                  <h4>{cat.name}</h4>
                  <p className="text-xs text-muted">{cat.description}</p>
                  <p className="text-xs font-semibold" style={{ color: 'var(--color-primary)', marginTop: 4 }}>
                    {cat.count} vehicles available
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Categories;
