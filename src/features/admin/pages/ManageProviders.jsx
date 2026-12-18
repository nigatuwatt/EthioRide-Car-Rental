import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/context/NotificationContext';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { UsersTable } from '../components/UsersTable';

export function ManageProviders() {
  const { users, updateAnyUser } = useAuth();
  const { notify } = useNotifications();

  const providers = users.filter((u) => u.role === 'provider');

  const handleToggle = (target) => {
    const nextStatus = target.status === 'suspended' ? 'verified' : 'suspended';
    updateAnyUser(target.id, { status: nextStatus });
    notify({ title: 'Provider Status Updated', message: `${target.name} marked ${nextStatus}.` });
  };

  return (
    <div>
      <DashboardHeader
        title="Manage Providers"
        subtitle="Verify fleet partner accounts and monitor compliance."
      />
      <UsersTable users={providers} onToggleStatus={handleToggle} />
    </div>
  );
}

export default ManageProviders;
