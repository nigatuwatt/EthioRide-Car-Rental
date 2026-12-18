import { Link, NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { mainNavigation, getDashboardPath } from '@/app/navigation';
import { useAuth } from '@/hooks/useAuth';

export function MobileMenu({ isOpen, onClose }) {
  const { user, logout } = useAuth();

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      style={{ justifyContent: 'flex-end', padding: 0 }}
      onClick={onClose}
    >
      <div
        style={{
          width: 290,
          height: '100%',
          backgroundColor: 'var(--bg-surface)',
          borderLeft: '1px solid var(--border-color)',
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-between">
          <span className="font-bold">DriveEase Menu</span>
          <button type="button" onClick={onClose} className="btn btn-ghost btn-sm" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="flex" style={{ flexDirection: 'column', gap: '0.35rem' }}>
          {mainNavigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: 'auto' }}>
          {user ? (
            <div className="flex" style={{ flexDirection: 'column', gap: '0.5rem' }}>
              <Link to={getDashboardPath(user.role)} onClick={onClose} className="btn btn-primary">
                Go to Dashboard
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  onClose();
                }}
                className="btn btn-outline"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex" style={{ flexDirection: 'column', gap: '0.5rem' }}>
              <Link to="/login" onClick={onClose} className="btn btn-outline">
                Sign In
              </Link>
              <Link to="/register" onClick={onClose} className="btn btn-primary">
                Create Account
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MobileMenu;
