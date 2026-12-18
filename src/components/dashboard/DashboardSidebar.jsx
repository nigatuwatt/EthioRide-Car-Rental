import { Sidebar } from '@/components/layout/Sidebar';
import { getRoleNavigation } from '@/app/navigation';

export function DashboardSidebar({ role = 'customer' }) {
  const { title, items } = getRoleNavigation(role);
  return <Sidebar title={title} items={items} />;
}

export default DashboardSidebar;
