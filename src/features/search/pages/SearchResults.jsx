import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useVehicles } from '@/hooks/useVehicles';
import { searchService } from '../services/searchService';
import { AdvancedSearch } from '../components/AdvancedSearch';
import { SearchFilters } from '../components/SearchFilters';
import { SortOptions } from '../components/SortOptions';
import { CarGrid } from '@/components/cars/CarGrid';

const DEFAULT_SEARCH = {
  query: '',
  location: '',
  category: '',
  transmission: '',
  fuelType: '',
  minSeats: '',
  maxPrice: 350,
  availableOnly: true,
};

export function SearchResults() {
  const { vehicles } = useVehicles();
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    ...DEFAULT_SEARCH,
    query: searchParams.get('q') || '',
    location: searchParams.get('location') || '',
    category: searchParams.get('category') || '',
  });
  const [sortBy, setSortBy] = useState('featured');

  const results = useMemo(
    () => searchService.filterVehicles(vehicles, filters, sortBy),
    [vehicles, filters, sortBy]
  );

  return (
    <div className="container section">
      <div className="section-header">
        <div>
          <h1>Search & Filter Vehicles</h1>
          <p className="text-muted">Compare models across hubs, seat capacities, and fuel types.</p>
        </div>
        <SortOptions value={sortBy} onChange={setSortBy} />
      </div>

      <AdvancedSearch filters={filters} onChange={setFilters} />

      <div className="catalog-layout">
        <SearchFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(DEFAULT_SEARCH)}
        />
        <div>
          <p className="text-sm text-muted" style={{ marginBottom: '1rem' }}>
            Showing <strong>{results.length}</strong> matching vehicles
          </p>
          <CarGrid vehicles={results} />
        </div>
      </div>
    </div>
  );
}

export default SearchResults;
