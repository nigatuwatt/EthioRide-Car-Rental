import { formatDate } from '@/utils/dateUtils';
import { Badge } from '@/components/common/Badge';

export function ActivityList({ items = [] }) {
  if (!items.length) {
    return <p className="text-sm text-muted">No recent activity yet.</p>;
  }

  return (
    <div className="flex" style={{ flexDirection: 'column', gap: '0.75rem' }}>
      {items.map((item) => (
        <div
          key={item.id}
          className="flex-between"
          style={{
            padding: '0.75rem 0.9rem',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--bg-surface-muted)',
          }}
        >
          <div>
            <p className="text-sm font-semibold">{item.title}</p>
            <p className="text-xs text-muted">{item.subtitle || formatDate(item.createdAt)}</p>
          </div>
          {item.badge && <Badge variant={item.variant || 'neutral'}>{item.badge}</Badge>}
        </div>
      ))}
    </div>
  );
}

export default ActivityList;
