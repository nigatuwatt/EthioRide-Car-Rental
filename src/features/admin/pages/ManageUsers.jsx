import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/context/NotificationContext';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { UsersTable } from '../components/UsersTable';

export function ManageUsers() {
  const { users, updateAnyUser } = useAuth();
  const { notify } = useNotifications();

  const handleToggle = (target) => {
    const nextStatus = target.status === 'suspended' ? 'active' : 'suspended';
    updateAnyUser(target.id, { status: nextStatus });
    notify({ title: 'User Updated', message: `${target.name} is now ${nextStatus}.` });
  };

  return (
    <div>
      <DashboardHeader title="Manage Users" subtitle="Review customer, provider, and admin accounts." />
      <UsersTable users={users} onToggleStatus={handleToggle} />
    </div>
  );
}

export default ManageUsers;
