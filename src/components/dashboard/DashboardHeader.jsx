export function DashboardHeader({ title, subtitle, actions }) {
  return (
    <div
      className="flex-between flex-wrap"
      style={{ marginBottom: '1.75rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}
    >
      <div>
        <h1 style={{ fontSize: '1.75rem' }}>{title}</h1>
        {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex gap-1 flex-wrap">{actions}</div>}
    </div>
  );
}

export default DashboardHeader;
