import { useState } from 'react';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { useNotifications } from '@/context/NotificationContext';
import { storageService } from '@/services/storageService';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';

export function SystemSettings() {
  const { notify } = useNotifications();
  const [settings, setSettings] = useState(() =>
    storageService.get('system_settings', {
      platformName: 'DriveEase',
      serviceFeePercent: 8,
      taxPercent: 10,
      supportEmail: 'support@driveease.example.com',
      allowNewProviders: true,
    })
  );

  const handleSave = (e) => {
    e.preventDefault();
    storageService.set('system_settings', settings);
    notify({ title: 'Settings Saved', message: 'Platform configuration updated.', type: 'success' });
  };

  return (
    <div>
      <DashboardHeader
        title="System Settings"
        subtitle="Configure platform fees, tax rates, and onboarding controls."
      />

      <form onSubmit={handleSave} className="card card-body flex" style={{ maxWidth: 640, flexDirection: 'column', gap: '1rem' }}>
        <Input
          label="Platform Name"
          value={settings.platformName}
          onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
        />
        <div className="grid grid-2">
          <Input
            label="Service Fee (%)"
            type="number"
            value={settings.serviceFeePercent}
            onChange={(e) => setSettings({ ...settings, serviceFeePercent: Number(e.target.value) })}
          />
          <Input
            label="Default Tax Rate (%)"
            type="number"
            value={settings.taxPercent}
            onChange={(e) => setSettings({ ...settings, taxPercent: Number(e.target.value) })}
          />
        </div>
        <Input
          label="Support Email"
          type="email"
          value={settings.supportEmail}
          onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
        />
        <label className="flex" style={{ alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={settings.allowNewProviders}
            onChange={(e) => setSettings({ ...settings, allowNewProviders: e.target.checked })}
          />
          <span className="text-sm">Allow self-service provider registrations</span>
        </label>
        <div>
          <Button type="submit">Save Configuration</Button>
        </div>
      </form>
    </div>
  );
}

export default SystemSettings;
