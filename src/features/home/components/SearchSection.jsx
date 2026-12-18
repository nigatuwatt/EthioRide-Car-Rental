import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { locations } from '@/data/locations';
import { categories } from '@/data/categories';
import { addDaysISO } from '@/utils/dateUtils';
import { Button } from '@/components/common/Button';

export function SearchSection() {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [pickupDate, setPickupDate] = useState(addDaysISO(null, 1));
  const [returnDate, setReturnDate] = useState(addDaysISO(null, 4));

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (category) params.set('category', category);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="container" style={{ marginTop: '-2.5rem', position: 'relative', zIndex: 10 }}>
      <form
        onSubmit={handleSearch}
        className="card card-body grid grid-4"
        style={{ boxShadow: 'var(--shadow-lg)', alignItems: 'end', gap: '1rem' }}
      >
        <div className="form-group">
          <label className="form-label">Pickup City</label>
          <select className="form-control" value={location} onChange={(e) => setLocation(e.target.value)}>
            <option value="">All Cities</option>
            {locations.map((l) => (
              <option key={l.id} value={l.city}>
                {l.city}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Category</label>
          <select className="form-control" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-2" style={{ gap: '0.5rem' }}>
          <div className="form-group">
            <label className="form-label">Pickup</label>
            <input
              type="date"
              className="form-control"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Return</label>
            <input
              type="date"
              className="form-control"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
            />
          </div>
        </div>

        <Button type="submit" size="lg">
          <Search size={18} /> Find Vehicles
        </Button>
      </form>
    </div>
  );
}

export default SearchSection;
