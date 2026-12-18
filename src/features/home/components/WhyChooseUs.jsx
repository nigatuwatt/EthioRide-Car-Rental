import { Clock, CreditCard, Headphones, Shield } from 'lucide-react';

const REASONS = [
  { icon: Shield, title: 'Verified Inspections', desc: 'Every provider vehicle passes a 45-point safety checklist.' },
  { icon: CreditCard, title: 'Zero Hidden Fees', desc: 'Clear tax, insurance, and service breakdowns before you pay.' },
  { icon: Clock, title: 'Free 24h Cancellation', desc: 'Plans change—cancel up to 24 hours ahead at no charge.' },
  { icon: Headphones, title: '24/7 Roadside Care', desc: 'Round-the-clock live support wherever your route takes you.' },
];

export function WhyChooseUs() {
  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-surface-muted)' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Why Choose DriveEase</h2>
            <p className="text-muted">Built for reliability, transparency, and driver confidence.</p>
          </div>
        </div>
        <div className="grid grid-4">
          {REASONS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card card-body flex" style={{ flexDirection: 'column', gap: '0.65rem' }}>
              <Icon size={24} color="var(--color-primary)" />
              <h4>{title}</h4>
              <p className="text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
