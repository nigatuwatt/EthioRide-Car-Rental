import { Car } from 'lucide-react';

export function EmptyState({
  title = 'Nothing found',
  description = 'Try adjusting your filters or creating a new entry.',
  icon: Icon = Car,
  action = null,
}) {
  return (
    <div
      className="card card-body flex-center"
      style={{ flexDirection: 'column', textAlign: 'center', padding: '3rem 1.5rem', gap: '0.75rem' }}
    >
      <div
        className="flex-center"
        style={{
          width: 56,
          height: 56,
          borderRadius: '9999px',
          backgroundColor: 'var(--bg-surface-muted)',
          color: 'var(--color-primary)',
        }}
      >
        <Icon size={26} />
      </div>
      <h3>{title}</h3>
      <p className="text-sm text-muted" style={{ maxWidth: 420 }}>
        {description}
      </p>
      {action && <div style={{ marginTop: '0.5rem' }}>{action}</div>}
    </div>
  );
}

export default EmptyState;
