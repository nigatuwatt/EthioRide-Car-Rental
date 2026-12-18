import { useState } from 'react';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { Button } from '@/components/common/Button';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { isStrongPassword, isValidEmail } from '@/utils/validationUtils';

export function RegisterForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'customer',
    phone: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('Full name is required');
    if (!isValidEmail(form.email)) return setError('Enter a valid email address');
    if (!isStrongPassword(form.password)) return setError('Password must be at least 6 characters');

    try {
      setError('');
      onSubmit(form);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex" style={{ flexDirection: 'column', gap: '0.9rem' }}>
      <ErrorMessage message={error} />
      <Input
        label="Full Name"
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Jordan Rivera"
      />
      <Input
        label="Email Address"
        type="email"
        required
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="jordan@example.com"
      />
      <Input
        label="Phone Number"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        placeholder="+1 (415) 555-0190"
      />
      <Select
        label="Account Role"
        value={form.role}
        onChange={(e) => setForm({ ...form, role: e.target.value })}
        options={[
          { label: 'Customer (Rent Vehicles)', value: 'customer' },
          { label: 'Provider (List Fleet)', value: 'provider' },
        ]}
      />
      <Input
        label="Password"
        type="password"
        required
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        placeholder="Minimum 6 characters"
      />
      <Button type="submit" size="lg">
        Create Account
      </Button>
    </form>
  );
}

export default RegisterForm;
