import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useVehicles } from '@/hooks/useVehicles';
import { CarGrid } from '@/components/cars/CarGrid';

export function FeaturedCars() {
  const { vehicles } = useVehicles();
  const featured = vehicles.filter((v) => v.featured).slice(0, 6);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Featured Fleet</h2>
            <p className="text-muted">Hand-picked top-rated vehicles ready for immediate pickup.</p>
          </div>
          <Link to="/vehicles" className="btn btn-outline btn-sm">
            View All Vehicles <ArrowRight size={16} />
          </Link>
        </div>

        <CarGrid vehicles={featured} />
      </div>
    </section>
  );
}

export default FeaturedCars;
