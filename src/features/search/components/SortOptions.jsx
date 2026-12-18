export function SortOptions({ value, onChange }) {
  return (
    <select
      aria-label="Sort vehicles"
      className="form-control"
      style={{ width: 'auto', minWidth: 180 }}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="featured">Recommended</option>
      <option value="price_asc">Price: Low to High</option>
      <option value="price_desc">Price: High to Low</option>
      <option value="rating">Top Rated</option>
    </select>
  );
}

export default SortOptions;
