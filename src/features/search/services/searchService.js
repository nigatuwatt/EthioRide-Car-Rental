export const searchService = {
  filterVehicles(vehicles = [], filters = {}, sortBy = 'featured') {
    const query = String(filters.query || '').trim().toLowerCase();

    const matched = vehicles.filter((v) => {
      if (query) {
        const haystack = `${v.make} ${v.model} ${v.location} ${v.category} ${v.fuelType}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      if (filters.category && v.category.toLowerCase() !== filters.category.toLowerCase()) return false;
      if (filters.location && v.location.toLowerCase() !== filters.location.toLowerCase()) return false;
      if (filters.transmission && v.transmission !== filters.transmission) return false;
      if (filters.fuelType && v.fuelType !== filters.fuelType) return false;
      if (filters.minSeats && Number(v.seats) < Number(filters.minSeats)) return false;
      if (filters.maxPrice && Number(v.pricePerDay) > Number(filters.maxPrice)) return false;
      if (filters.availableOnly && !v.available) return false;
      return true;
    });

    const sorted = [...matched];
    switch (sortBy) {
      case 'price_asc':
        sorted.sort((a, b) => a.pricePerDay - b.pricePerDay);
        break;
      case 'price_desc':
        sorted.sort((a, b) => b.pricePerDay - a.pricePerDay);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
        break;
    }
    return sorted;
  },
};
