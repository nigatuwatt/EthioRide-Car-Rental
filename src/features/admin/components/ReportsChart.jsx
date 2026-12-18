const CATEGORY_SHARE = [
  { label: 'Electric', value: 38, color: 'var(--color-primary)' },
  { label: 'SUV', value: 29, color: 'var(--color-secondary)' },
  { label: 'Luxury', value: 19, color: 'var(--color-accent)' },
  { label: 'Hybrid & Sedan', value: 14, color: 'var(--color-success)' },
];

export function ReportsChart() {
  return (
    <div className="card card-body flex" style={{ flexDirection: 'column', gap: '1rem' }}>
      <div className="flex-between">
        <h3>Bookings by Category Share</h3>
        <span className="text-xs text-muted">Q4 2026</span>
      </div>

      {CATEGORY_SHARE.map((item) => (
        <div key={item.label} className="flex" style={{ flexDirection: 'column', gap: '0.35rem' }}>
          <div className="flex-between text-sm">
            <span>{item.label}</span>
            <span className="font-semibold">{item.value}%</span>
          </div>
          <div
            style={{
              height: 10,
              borderRadius: '9999px',
              backgroundColor: 'var(--bg-surface-muted)',
              overflow: 'hidden',
            }}
          >
            <div style={{ width: `${item.value}%`, height: '100%', backgroundColor: item.color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default ReportsChart;
