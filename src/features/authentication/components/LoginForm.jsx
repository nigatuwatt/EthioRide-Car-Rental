import { useState } from 'react';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { ErrorMessage } from '@/components/common/ErrorMessage';

export function LoginForm({ onSubmit }) {
  const [email, setEmail] = useState('alex.mercer@example.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      setError('');
      onSubmit({ email, password });
    } catch (err) {
      setError(err.message);
    }
  };

  const fillDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('password123');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex" style={{ flexDirection: 'column', gap: '1rem' }}>
      <ErrorMessage message={error} />
      <Input
        label="Email Address"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
      />
      <Input
        label="Password"
        type="password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
      />
      <Button type="submit" size="lg">
        Sign In
      </Button>

      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.85rem' }}>
        <p className="text-xs text-muted" style={{ marginBottom: '0.5rem' }}>
          Quick-fill demo accounts (password: <code>password123</code>):
        </p>
        <div className="flex gap-1 flex-wrap">
          <Button type="button" variant="secondary" size="sm" onClick={() => fillDemo('alex.mercer@example.com')}>
            Customer
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={() => fillDemo('elena.vance@example.com')}>
            Provider
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={() => fillDemo('admin@driveease.com')}>
            Admin
          </Button>
        </div>
      </div>
    </form>
  );
}

export default LoginForm;
