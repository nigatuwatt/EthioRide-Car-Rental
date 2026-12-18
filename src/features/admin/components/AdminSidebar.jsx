import { Sidebar } from '@/components/layout/Sidebar';
import { getRoleNavigation } from '@/app/navigation';

export function AdminSidebar() {
  const { title, items } = getRoleNavigation('admin');
  return <Sidebar title={title} items={items} />;
}

export default AdminSidebar;
