export function DatePicker({ label, value, min, onChange, error }) {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <input
        type="date"
        className="form-control"
        value={value}
        min={min}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}

export default DatePicker;
