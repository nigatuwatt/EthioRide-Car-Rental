import { Link, Outlet } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export function AuthLayout({ children }) {
  return (
    <div className="auth-wrapper">
      <aside className="auth-aside">
        <Link to="/" className="flex" style={{ alignItems: 'center', gap: '0.6rem', color: '#fff' }}>
          <img src="/logo.svg" alt="DriveEase" width={36} height={36} />
          <span className="font-bold text-lg">DriveEase</span>
        </Link>

        <div>
          <h1 style={{ color: '#fff', marginBottom: '1rem' }}>Drive smarter on every journey.</h1>
          <p style={{ color: 'rgba(255,255,255,0.82)', marginBottom: '1.75rem' }}>
            Unlock instant reservations across verified electric, SUV, and luxury fleets with zero hidden fees.
          </p>
          <ul className="flex" style={{ flexDirection: 'column', gap: '0.75rem' }}>
            {[
              'Instant booking confirmation & digital key pickup',
              'Comprehensive insurance options & 24/7 roadside help',
              'Dedicated Customer, Provider, and Admin portals',
            ].map((point) => (
              <li key={point} className="flex" style={{ alignItems: 'center', gap: '0.6rem', color: '#e2e8f0' }}>
                <CheckCircle2 size={18} color="#38bdf8" />
                <span className="text-sm">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.65)' }}>
          DriveEase Mobility Platform • Trusted in 40+ cities
        </p>
      </aside>

      <main className="auth-main">
        <div className="card auth-card animate-fade-in">{children || <Outlet />}</div>
      </main>
    </div>
  );
}

export default AuthLayout;
