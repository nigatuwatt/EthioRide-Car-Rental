import { locations } from '@/data/locations';

export function LocationPicker({ label, value, onChange }) {
  const options = locations.map((loc) => `${loc.city} — ${loc.hub}`);

  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <select className="form-control" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export default LocationPicker;
