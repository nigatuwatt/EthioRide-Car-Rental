import { CalendarCheck, KeyRound, Search } from 'lucide-react';

const STEPS = [
  {
    icon: Search,
    step: '01',
    title: 'Search & Compare',
    description: 'Filter by city, dates, powertrain, and budget with upfront daily pricing.',
  },
  {
    icon: CalendarCheck,
    step: '02',
    title: 'Book in Minutes',
    description: 'Select optional full coverage insurance and confirm your reservation online.',
  },
  {
    icon: KeyRound,
    step: '03',
    title: 'Unlock & Drive',
    description: 'Pick up at the hub or unlock with your digital pass—zero counter lines.',
  },
];

export function HowItWorks() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>How DriveEase Works</h2>
            <p className="text-muted">From search to ignition in three effortless steps.</p>
          </div>
        </div>

        <div className="grid grid-3">
          {STEPS.map(({ icon: Icon, step, title, description }) => (
            <div key={step} className="card card-body flex" style={{ flexDirection: 'column', gap: '0.75rem' }}>
              <div className="flex-between">
                <div
                  className="flex-center"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-primary-soft)',
                    color: 'var(--color-primary)',
                  }}
                >
                  <Icon size={21} />
                </div>
                <span className="font-bold text-muted" style={{ fontSize: '1.25rem' }}>
                  {step}
                </span>
              </div>
              <h3>{title}</h3>
              <p className="text-sm">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
