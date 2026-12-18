import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-surface)',
        paddingBlock: '3rem 2rem',
        marginTop: 'auto',
      }}
    >
      <div className="container">
        <div className="grid grid-4" style={{ marginBottom: '2rem' }}>
          <div>
            <div className="flex" style={{ alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <img src="/logo.svg" alt="DriveEase" width={30} height={30} />
              <span className="font-bold text-lg">DriveEase</span>
            </div>
            <p className="text-sm text-muted">
              Seamless car rentals, verified local fleets, and transparent pricing across major cities.
            </p>
          </div>

          <div>
            <h4 style={{ marginBottom: '0.75rem' }}>Explore</h4>
            <ul className="flex" style={{ flexDirection: 'column', gap: '0.45rem' }}>
              <li><Link to="/vehicles" className="text-sm text-muted">Browse Vehicles</Link></li>
              <li><Link to="/search" className="text-sm text-muted">Advanced Search</Link></li>
              <li><Link to="/about" className="text-sm text-muted">About Us</Link></li>
              <li><Link to="/faq" className="text-sm text-muted">FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '0.75rem' }}>Portals</h4>
            <ul className="flex" style={{ flexDirection: 'column', gap: '0.45rem' }}>
              <li><Link to="/customer/dashboard" className="text-sm text-muted">Customer Portal</Link></li>
              <li><Link to="/provider/dashboard" className="text-sm text-muted">Provider Hub</Link></li>
              <li><Link to="/admin/dashboard" className="text-sm text-muted">Admin Console</Link></li>
              <li><Link to="/help" className="text-sm text-muted">Help Center</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '0.75rem' }}>Support</h4>
            <ul className="flex" style={{ flexDirection: 'column', gap: '0.45rem' }}>
              <li className="text-sm text-muted">support@driveease.example.com</li>
              <li className="text-sm text-muted">+1 (800) 555-0199</li>
              <li><Link to="/contact" className="text-sm text-muted">Contact Support</Link></li>
            </ul>
          </div>
        </div>

        <div
          className="flex-between flex-wrap"
          style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}
        >
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} DriveEase Mobility Platform. All rights reserved.
          </p>
          <p className="text-xs text-muted">Built with React + Vite</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
