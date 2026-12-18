import { CheckCheck } from 'lucide-react';
import { useNotifications } from '@/context/NotificationContext';
import { formatDate } from '@/utils/dateUtils';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';

export function Notifications() {
  const { notifications, markAsRead, markAllAsRead } = useNotifications();

  return (
    <div>
      <DashboardHeader
        title="Notifications"
        subtitle="Stay informed about reservation updates and member perks."
        actions={
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            <CheckCheck size={16} /> Mark All Read
          </Button>
        }
      />

      <div className="flex" style={{ flexDirection: 'column', gap: '0.85rem' }}>
        {notifications.map((n) => (
          <div
            key={n.id}
            className="card card-body flex-between flex-wrap"
            style={{
              borderLeft: n.read ? '1px solid var(--border-color)' : '4px solid var(--color-primary)',
            }}
          >
            <div>
              <div className="flex gap-1" style={{ alignItems: 'center', marginBottom: 4 }}>
                <h4>{n.title}</h4>
                {!n.read && <Badge variant="primary">New</Badge>}
              </div>
              <p className="text-sm">{n.message}</p>
              <p className="text-xs text-muted" style={{ marginTop: 4 }}>
                {formatDate(n.createdAt)}
              </p>
            </div>
            {!n.read && (
              <Button variant="ghost" size="sm" onClick={() => markAsRead(n.id)}>
                Mark Read
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notifications;
