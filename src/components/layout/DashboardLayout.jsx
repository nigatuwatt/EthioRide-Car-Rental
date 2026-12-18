import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';

export function DashboardLayout({ role, children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="dashboard-shell" style={{ flex: 1 }}>
        <DashboardSidebar role={role} />
        <main className="dashboard-main">{children || <Outlet />}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
