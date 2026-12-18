import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';

export function Contact() {
  return (
    <div className="container section">
      <h1 style={{ marginBottom: '0.35rem' }}>Contact Support</h1>
      <p className="text-muted" style={{ marginBottom: '2rem' }}>
        Questions about an upcoming trip, fleet onboarding, or billing? We are here 24/7.
      </p>

      <div className="detail-layout">
        <ContactForm />

        <div className="card card-body flex" style={{ flexDirection: 'column', gap: '1rem' }}>
          <h3>Direct Channels</h3>
          <div className="flex" style={{ gap: '0.65rem', alignItems: 'center' }}>
            <Mail size={18} color="var(--color-primary)" />
            <span className="text-sm">support@driveease.example.com</span>
          </div>
          <div className="flex" style={{ gap: '0.65rem', alignItems: 'center' }}>
            <Phone size={18} color="var(--color-primary)" />
            <span className="text-sm">+1 (800) 555-0199</span>
          </div>
          <div className="flex" style={{ gap: '0.65rem', alignItems: 'center' }}>
            <MapPin size={18} color="var(--color-primary)" />
            <span className="text-sm">Bole Road, Addis Ababa, Ethiopia</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
