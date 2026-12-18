import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { Avatar } from '@/components/common/Avatar';

export function CustomerProfile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    city: user?.city || '',
    licenseNumber: user?.licenseNumber || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(form);
  };

  return (
    <div>
      <DashboardHeader title="Customer Profile" subtitle="Keep your contact and driver license details up to date." />

      <div className="card card-body" style={{ maxWidth: 640 }}>
        <div className="flex" style={{ alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <Avatar src={user?.avatar} name={user?.name} size={64} />
          <div>
            <h3>{user?.name}</h3>
            <p className="text-sm text-muted">{user?.email}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex" style={{ flexDirection: 'column', gap: '1rem' }}>
          <Input
            label="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            label="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <Input
            label="Home City"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
          />
          <Input
            label="Driver License Number"
            value={form.licenseNumber}
            onChange={(e) => setForm({ ...form, licenseNumber: e.target.value })}
          />
          <div>
            <Button type="submit">Save Profile</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CustomerProfile;
