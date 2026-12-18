import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useVehicles } from '@/hooks/useVehicles';
import { useDebounce } from '@/hooks/useDebounce';
import { searchService } from '@/features/search/services/searchService';
import { CarSearchBar } from '@/components/cars/CarSearchBar';
import { CarFilters } from '@/components/cars/CarFilters';
import { CarGrid } from '@/components/cars/CarGrid';
import { Pagination } from '@/components/common/Pagination';
import { SortOptions } from '@/features/search/components/SortOptions';
import { Button } from '@/components/common/Button';

const INITIAL_FILTERS = {
  category: '',
  location: '',
  transmission: '',
  fuelType: '',
  maxPrice: 350,
  availableOnly: false,
};

export function VehicleListing() {
  const { vehicles } = useVehicles();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState({
    ...INITIAL_FILTERS,
    category: searchParams.get('category') || '',
    location: searchParams.get('location') || '',
  });
  const [sortBy, setSortBy] = useState('featured');
  const [page, setPage] = useState(1);

  const debouncedQuery = useDebounce(query, 200);
  const pageSize = 6;

  const filtered = useMemo(
    () => searchService.filterVehicles(vehicles, { ...filters, query: debouncedQuery }, sortBy),
    [vehicles, filters, debouncedQuery, sortBy]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const resetAll = () => {
    setQuery('');
    setFilters(INITIAL_FILTERS);
    setPage(1);
  };

  return (
    <div className="container section">
      <div className="section-header">
        <div>
          <h1>Explore Our Fleet</h1>
          <p className="text-muted">Browse verified electric, luxury, SUV, and economy rentals.</p>
        </div>
        <div className="flex gap-1 flex-wrap" style={{ alignItems: 'center' }}>
          <span className="text-sm text-muted">{filtered.length} vehicles found</span>
          <SortOptions value={sortBy} onChange={setSortBy} />
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <CarSearchBar
          value={query}
          onChange={(val) => {
            setQuery(val);
            setPage(1);
          }}
        />
      </div>

      <div className="catalog-layout">
        <CarFilters
          filters={filters}
          onChange={(next) => {
            setFilters(next);
            setPage(1);
          }}
          onReset={resetAll}
        />

        <div>
          <CarGrid
            vehicles={paginated}
            action={
              <Button variant="outline" onClick={resetAll}>
                Clear All Filters
              </Button>
            }
          />
          <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}

export default VehicleListing;
