export function Select({ label, options = [], error, id, className = '', ...props }) {
  const selectId = id || props.name || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className={`form-group ${className}`.trim()}>
      {label && (
        <label htmlFor={selectId} className="form-label">
          {label}
        </label>
      )}
      <select id={selectId} className="form-control" {...props}>
        {options.map((opt) => {
          const value = typeof opt === 'object' ? opt.value : opt;
          const text = typeof opt === 'object' ? opt.label : opt;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}

export default Select;
