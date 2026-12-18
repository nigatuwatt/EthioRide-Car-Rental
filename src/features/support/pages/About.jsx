import { ShieldCheck, Users, Zap } from 'lucide-react';

export function About() {
  return (
    <div className="container section">
      <div style={{ maxWidth: 760, marginBottom: '2.5rem' }}>
        <h1>About DriveEase</h1>
        <p className="text-lg" style={{ marginTop: '0.75rem' }}>
          DriveEase connects modern travelers with vetted local fleets and electric mobility partners—eliminating rental counter friction with transparent pricing and digital pickup.
        </p>
      </div>

      <div className="grid grid-3">
        {[
          {
            icon: Zap,
            title: 'EV-First Fleet',
            desc: 'Over 40% of our marketplace comprises zero-emission and hybrid vehicles.',
          },
          {
            icon: ShieldCheck,
            title: 'Safety Certified',
            desc: 'Every partner undergoes verification and 45-point vehicle maintenance checks.',
          },
          {
            icon: Users,
            title: 'Built for Community',
            desc: 'Empowering independent fleet owners to grow sustainable mobility businesses.',
          },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card card-body flex" style={{ flexDirection: 'column', gap: '0.65rem' }}>
            <Icon size={26} color="var(--color-primary)" />
            <h3>{title}</h3>
            <p className="text-sm">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
