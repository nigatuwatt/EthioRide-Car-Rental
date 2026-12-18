import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';

export function ProviderProfile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    companyName: user?.companyName || 'DriveEase Partner Fleet',
    phone: user?.phone || '',
    city: user?.city || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(form);
  };

  return (
    <div>
      <DashboardHeader
        title="Provider Profile"
        subtitle="Manage your fleet business identity and verification details."
        actions={<Badge variant="success">Verified Partner</Badge>}
      />

      <form onSubmit={handleSubmit} className="card card-body flex" style={{ maxWidth: 640, flexDirection: 'column', gap: '1rem' }}>
        <Input
          label="Owner / Manager Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          label="Company / Fleet Name"
          value={form.companyName}
          onChange={(e) => setForm({ ...form, companyName: e.target.value })}
        />
        <Input
          label="Business Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <Input
          label="Primary Operating City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />
        <div>
          <Button type="submit">Save Business Profile</Button>
        </div>
      </form>
    </div>
  );
}

export default ProviderProfile;
