import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { useNotifications } from '@/context/NotificationContext';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const { notify } = useNotifications();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    notify({
      title: 'Reset Link Sent',
      message: `Password recovery instructions sent to ${email}.`,
      type: 'success',
    });
  };

  return (
    <div>
      <h2 style={{ marginBottom: '0.35rem' }}>Forgot password</h2>
      <p className="text-sm text-muted" style={{ marginBottom: '1.25rem' }}>
        Enter your email address and we will send you a reset link.
      </p>

      {sent ? (
        <div className="card card-body" style={{ backgroundColor: 'var(--color-success-soft)' }}>
          <p className="text-sm font-semibold">Check your inbox</p>
          <p className="text-xs text-muted" style={{ marginTop: '0.25rem' }}>
            We sent a recovery link to <strong>{email}</strong>. You can preview the reset screen directly{' '}
            <Link to="/reset-password" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
              here
            </Link>
            .
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex" style={{ flexDirection: 'column', gap: '1rem' }}>
          <Input
            label="Email Address"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <Button type="submit" size="lg">
            Send Reset Link
          </Button>
        </form>
      )}

      <p className="text-sm text-muted" style={{ marginTop: '1.25rem', textAlign: 'center' }}>
        Remembered your password?{' '}
        <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
          Back to sign in
        </Link>
      </p>
    </div>
  );
}

export default ForgotPassword;
