export function StatCard({ title, value, trend, icon: Icon, tone = 'primary' }) {
  const colorVar = `var(--color-${tone})`;
  const softVar = `var(--color-${tone}-soft, var(--bg-surface-muted))`;

  return (
    <div className="card card-body flex-between" style={{ alignItems: 'flex-start' }}>
      <div>
        <p className="text-xs text-muted font-semibold" style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {title}
        </p>
        <p className="font-bold" style={{ fontSize: '1.7rem', marginTop: '0.3rem', color: 'var(--text-primary)' }}>
          {value}
        </p>
        {trend && <p className="text-xs text-muted" style={{ marginTop: '0.25rem' }}>{trend}</p>}
      </div>
      {Icon && (
        <div
          className="flex-center"
          style={{
            width: 42,
            height: 42,
            borderRadius: 'var(--radius-sm)',
            backgroundColor: softVar,
            color: colorVar,
          }}
        >
          <Icon size={20} />
        </div>
      )}
    </div>
  );
}

export default StatCard;
