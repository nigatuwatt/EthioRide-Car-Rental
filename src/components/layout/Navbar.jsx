import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Bell, LogOut, Menu, Moon, Sun, User } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/context/ThemeContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useNotifications } from '@/context/NotificationContext';
import { mainNavigation, getDashboardPath } from '@/app/navigation';
import { Avatar } from '@/components/common/Avatar';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { currency, setCurrency, currencies } = useCurrency();
  const { unreadCount } = useNotifications();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="flex-center gap-1 font-bold" style={{ fontSize: '1.15rem' }}>
            <img src="/logo.svg" alt="DriveEase" width={34} height={34} />
            <span>DriveEase</span>
          </Link>

          <nav className="nav-links desktop-only" aria-label="Primary navigation">
            {mainNavigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex-center gap-1">
            <select
              aria-label="Currency selector"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="form-control desktop-only"
              style={{ width: 'auto', padding: '0.35rem 0.6rem', fontSize: '0.82rem' }}
            >
              {currencies.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={toggleTheme}
              className="btn btn-ghost btn-sm"
              aria-label="Toggle theme"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {user ? (
              <div className="desktop-only" style={{ alignItems: 'center', gap: '0.5rem' }}>
                <Link to="/customer/notifications" className="btn btn-ghost btn-sm" style={{ position: 'relative' }}>
                  <Bell size={18} />
                  {unreadCount > 0 && (
                    <span
                      style={{
                        position: 'absolute',
                        top: 2,
                        right: 2,
                        width: 16,
                        height: 16,
                        borderRadius: '9999px',
                        backgroundColor: 'var(--color-danger)',
                        color: '#fff',
                        fontSize: '0.65rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {unreadCount}
                    </span>
                  )}
                </Link>
                <Link to={getDashboardPath(user.role)} className="btn btn-secondary btn-sm">
                  <Avatar src={user.avatar} name={user.name} size={24} />
                  <span>{user.name.split(' ')[0]}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn btn-ghost btn-sm"
                  title="Sign out"
                  aria-label="Sign out"
                >
                  <LogOut size={17} />
                </button>
              </div>
            ) : (
              <div className="desktop-only" style={{ gap: '0.5rem' }}>
                <Link to="/login" className="btn btn-ghost btn-sm">
                  <User size={16} />
                  <span>Sign In</span>
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  Get Started
                </Link>
              </div>
            )}

            <button
              type="button"
              className="btn btn-ghost btn-sm mobile-only"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

export default Navbar;
