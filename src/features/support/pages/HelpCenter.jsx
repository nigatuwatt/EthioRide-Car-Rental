import { Link } from 'react-router-dom';
import { BookOpen, Car, CreditCard, ShieldAlert } from 'lucide-react';

const TOPICS = [
  { icon: Car, title: 'Pickup & Digital Keys', desc: 'Instructions for airport hubs and contactless unlock.', link: '/faq' },
  { icon: CreditCard, title: 'Billing & Invoices', desc: 'View payment history, currency settings, and receipts.', link: '/payments/history' },
  { icon: ShieldAlert, title: 'Roadside Assistance', desc: 'Emergency contact channels and insurance claims.', link: '/contact' },
  { icon: BookOpen, title: 'Provider Onboarding', desc: 'Publish vehicles and manage fleet availability.', link: '/provider/dashboard' },
];

export function HelpCenter() {
  return (
    <div className="container section">
      <h1 style={{ marginBottom: '0.35rem' }}>Help Center</h1>
      <p className="text-muted" style={{ marginBottom: '2rem' }}>
        Browse self-service guides or reach out to our team directly.
      </p>

      <div className="grid grid-2">
        {TOPICS.map(({ icon: Icon, title, desc, link }) => (
          <Link key={title} to={link} className="card card-hover card-body flex" style={{ gap: '1rem', alignItems: 'flex-start' }}>
            <div
              className="flex-center"
              style={{
                width: 44,
                height: 44,
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--color-primary-soft)',
                color: 'var(--color-primary)',
                flexShrink: 0,
              }}
            >
              <Icon size={20} />
            </div>
            <div>
              <h3>{title}</h3>
              <p className="text-sm">{desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default HelpCenter;
