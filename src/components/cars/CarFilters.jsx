import { categories } from '@/data/categories';
import { locations } from '@/data/locations';
import { FUEL_TYPES, TRANSMISSION_TYPES } from '@/utils/constants';
import { Button } from '@/components/common/Button';
import { Select } from '@/components/common/Select';

export function CarFilters({ filters, onChange, onReset }) {
  return (
    <div className="card card-body flex" style={{ flexDirection: 'column', gap: '1rem' }}>
      <div className="flex-between">
        <h3>Filters</h3>
        <Button variant="ghost" size="sm" onClick={onReset}>
          Reset
        </Button>
      </div>

      <Select
        label="Category"
        value={filters.category || ''}
        onChange={(e) => onChange({ ...filters, category: e.target.value })}
        options={[
          { label: 'All Categories', value: '' },
          ...categories.map((c) => ({ label: c.name, value: c.name })),
        ]}
      />

      <Select
        label="Location"
        value={filters.location || ''}
        onChange={(e) => onChange({ ...filters, location: e.target.value })}
        options={[
          { label: 'All Cities', value: '' },
          ...locations.map((l) => ({ label: l.city, value: l.city })),
        ]}
      />

      <Select
        label="Transmission"
        value={filters.transmission || ''}
        onChange={(e) => onChange({ ...filters, transmission: e.target.value })}
        options={[
          { label: 'Any Transmission', value: '' },
          ...TRANSMISSION_TYPES.map((t) => ({ label: t, value: t })),
        ]}
      />

      <Select
        label="Fuel Type"
        value={filters.fuelType || ''}
        onChange={(e) => onChange({ ...filters, fuelType: e.target.value })}
        options={[
          { label: 'Any Fuel Type', value: '' },
          ...FUEL_TYPES.map((f) => ({ label: f, value: f })),
        ]}
      />

      <div className="form-group">
        <label htmlFor="max-price-range" className="form-label">
          Max Daily Price: ${filters.maxPrice || 350}
        </label>
        <input
          id="max-price-range"
          type="range"
          min="50"
          max="350"
          step="10"
          value={filters.maxPrice || 350}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
        />
      </div>

      <label className="flex" style={{ alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={Boolean(filters.availableOnly)}
          onChange={(e) => onChange({ ...filters, availableOnly: e.target.checked })}
        />
        <span className="text-sm">Available vehicles only</span>
      </label>
    </div>
  );
}

export default CarFilters;
