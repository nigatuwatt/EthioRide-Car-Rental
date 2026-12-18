import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { useNotifications } from '@/context/NotificationContext';

export function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const { notify } = useNotifications();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    if (password !== confirm) return setError('Passwords do not match.');
    notify({ title: 'Password Updated', message: 'You can now sign in with your new password.', type: 'success' });
    navigate('/login');
  };

  return (
    <div>
      <h2 style={{ marginBottom: '0.35rem' }}>Reset password</h2>
      <p className="text-sm text-muted" style={{ marginBottom: '1.25rem' }}>
        Choose a strong new password for your DriveEase account.
      </p>

      <form onSubmit={handleSubmit} className="flex" style={{ flexDirection: 'column', gap: '1rem' }}>
        <ErrorMessage message={error} />
        <Input
          label="New Password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Input
          label="Confirm New Password"
          type="password"
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        <Button type="submit" size="lg">
          Update Password
        </Button>
      </form>

      <p className="text-sm text-muted" style={{ marginTop: '1.25rem', textAlign: 'center' }}>
        <Link to="/login" style={{ color: 'var(--color-primary)' }}>
          Return to sign in
        </Link>
      </p>
    </div>
  );
}

export default ResetPassword;
