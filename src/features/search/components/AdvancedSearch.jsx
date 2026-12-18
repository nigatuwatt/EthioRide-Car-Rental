import { Select } from '@/components/common/Select';
import { Input } from '@/components/common/Input';
import { locations } from '@/data/locations';
import { categories } from '@/data/categories';

export function AdvancedSearch({ filters, onChange }) {
  return (
    <div className="card card-body grid grid-4" style={{ marginBottom: '1.5rem' }}>
      <Input
        label="Keyword"
        placeholder="Tesla, SUV, AWD..."
        value={filters.query || ''}
        onChange={(e) => onChange({ ...filters, query: e.target.value })}
      />
      <Select
        label="Pickup City"
        value={filters.location || ''}
        onChange={(e) => onChange({ ...filters, location: e.target.value })}
        options={[{ label: 'All Cities', value: '' }, ...locations.map((l) => l.city)]}
      />
      <Select
        label="Category"
        value={filters.category || ''}
        onChange={(e) => onChange({ ...filters, category: e.target.value })}
        options={[{ label: 'All Categories', value: '' }, ...categories.map((c) => c.name)]}
      />
      <Select
        label="Minimum Seats"
        value={filters.minSeats || ''}
        onChange={(e) => onChange({ ...filters, minSeats: e.target.value })}
        options={[
          { label: 'Any Seats', value: '' },
          { label: '2+ Seats', value: '2' },
          { label: '4+ Seats', value: '4' },
          { label: '5+ Seats', value: '5' },
          { label: '7+ Seats', value: '7' },
        ]}
      />
    </div>
  );
}

export default AdvancedSearch;
