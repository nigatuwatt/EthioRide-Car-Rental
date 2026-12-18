import { useCurrency } from '@/context/CurrencyContext';

const MONTHLY_DATA = [
  { month: 'Jul', amount: 1840 },
  { month: 'Aug', amount: 2450 },
  { month: 'Sep', amount: 2120 },
  { month: 'Oct', amount: 2890 },
  { month: 'Nov', amount: 3140 },
  { month: 'Dec', amount: 3680 },
];

export function EarningsChart() {
  const { formatPrice } = useCurrency();
  const max = Math.max(...MONTHLY_DATA.map((d) => d.amount));

  return (
    <div className="card card-body">
      <div className="flex-between" style={{ marginBottom: '1.25rem' }}>
        <h3>Monthly Revenue Trend</h3>
        <span className="text-xs text-muted">Last 6 months</span>
      </div>

      <div
        className="flex"
        style={{ alignItems: 'flex-end', justifyContent: 'space-between', height: 190, gap: '0.75rem' }}
      >
        {MONTHLY_DATA.map((item) => {
          const pct = Math.round((item.amount / max) * 100);
          return (
            <div
              key={item.month}
              className="flex"
              style={{ flex: 1, flexDirection: 'column', alignItems: 'center', gap: '0.45rem', height: '100%', justifyContent: 'flex-end' }}
            >
              <span className="text-xs text-muted">{formatPrice(item.amount)}</span>
              <div
                style={{
                  width: '100%',
                  maxWidth: 44,
                  height: `${pct}%`,
                  borderRadius: '8px 8px 4px 4px',
                  background: 'linear-gradient(180deg, var(--color-primary), var(--color-secondary))',
                }}
              />
              <span className="text-xs font-semibold">{item.month}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default EarningsChart;
