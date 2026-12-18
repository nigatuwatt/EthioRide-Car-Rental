import { CarFilters } from '@/components/cars/CarFilters';

export function SearchFilters({ filters, onChange, onReset }) {
  return <CarFilters filters={filters} onChange={onChange} onReset={onReset} />;
}

export default SearchFilters;
