import { NavLink } from 'react-router-dom';

export function Sidebar({ items = [], title = 'Menu' }) {
  return (
    <aside className="dashboard-sidebar" aria-label={title}>
      <p
        className="text-xs font-bold text-muted"
        style={{ padding: '0.25rem 0.9rem 0.5rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}
      >
        {title}
      </p>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            {Icon && <Icon size={18} />}
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </aside>
  );
}

export default Sidebar;
