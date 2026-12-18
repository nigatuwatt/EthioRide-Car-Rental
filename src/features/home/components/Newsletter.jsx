import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { useNotifications } from '@/context/NotificationContext';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const { notify } = useNotifications();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    notify({
      title: 'Subscribed!',
      message: `Seasonal fleet deals will be sent to ${email}.`,
      type: 'success',
    });
    setEmail('');
  };

  return (
    <section className="section">
      <div className="container">
        <div
          className="card card-body flex-between flex-wrap"
          style={{ background: 'var(--bg-hero)', color: '#ffffff', padding: '2.25rem', gap: '1.5rem' }}
        >
          <div>
            <h2 style={{ color: '#ffffff', marginBottom: '0.35rem' }}>Unlock Member-Only Fleet Rates</h2>
            <p style={{ color: 'rgba(255,255,255,0.82)' }}>
              Get seasonal promos, new EV arrivals, and airport pickup perks straight to your inbox.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex gap-1 flex-wrap" style={{ minWidth: 280 }}>
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control"
              style={{ width: 240, backgroundColor: '#ffffff', color: '#0f172a' }}
            />
            <Button type="submit" variant="secondary">
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
