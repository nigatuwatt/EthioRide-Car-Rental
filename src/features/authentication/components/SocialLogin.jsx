import { Button } from '@/components/common/Button';
import { useNotifications } from '@/context/NotificationContext';

export function SocialLogin() {
  const { notify } = useNotifications();

  const handleSocial = (provider) => {
    notify({
      title: `${provider} SSO`,
      message: `${provider} sign-in is mocked in prototype mode. Use a demo account above.`,
    });
  };

  return (
    <div style={{ marginTop: '1.25rem' }}>
      <div className="flex-center gap-1" style={{ marginBottom: '0.75rem' }}>
        <span style={{ flex: 1, height: 1, backgroundColor: 'var(--border-color)' }} />
        <span className="text-xs text-muted">or continue with</span>
        <span style={{ flex: 1, height: 1, backgroundColor: 'var(--border-color)' }} />
      </div>
      <div className="grid grid-2" style={{ gap: '0.75rem' }}>
        <Button variant="outline" onClick={() => handleSocial('Google')}>
          Google
        </Button>
        <Button variant="outline" onClick={() => handleSocial('Apple')}>
          Apple
        </Button>
      </div>
    </div>
  );
}

export default SocialLogin;
