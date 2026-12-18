import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="hero-banner">
      <div className="container grid grid-2" style={{ alignItems: 'center', gap: '2.5rem' }}>
        <div className="flex" style={{ flexDirection: 'column', gap: '1.25rem' }}>
          <span
            className="badge"
            style={{
              alignSelf: 'flex-start',
              backgroundColor: 'rgba(255,255,255,0.16)',
              color: '#e0f2fe',
            }}
          >
            <Sparkles size={14} /> 2026 Electric & Luxury Fleet Live
          </span>
          <h1>Rent the right car for every mile ahead.</h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.08rem', maxWidth: 520 }}>
            Discover verified electric sedans, adventure SUVs, and executive coupes from trusted local providers with transparent pricing.
          </p>
          <div className="flex gap-2 flex-wrap">
            <Link to="/vehicles" className="btn btn-primary btn-lg">
              Browse Fleet <ArrowRight size={18} />
            </Link>
            <Link
              to="/search"
              className="btn btn-outline btn-lg"
              style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.35)' }}
            >
              Advanced Search
            </Link>
          </div>
          <div className="flex gap-3 flex-wrap text-sm" style={{ color: 'rgba(255,255,255,0.82)', marginTop: '0.5rem' }}>
            <span className="flex" style={{ alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={17} color="#38bdf8" /> Full Insurance Available
            </span>
            <span>40+ City Hubs</span>
            <span>Instant Digital Keys</span>
          </div>
        </div>

        <div className="card" style={{ overflow: 'hidden', borderColor: 'rgba(255,255,255,0.2)', backgroundColor: 'rgba(255,255,255,0.06)' }}>
          <img
            src="/images/banners/hero-banner.svg"
            alt="DriveEase Premium Fleet"
            style={{ width: '100%', height: 'auto' }}
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
