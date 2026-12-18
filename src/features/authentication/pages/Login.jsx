import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { getDashboardPath } from '@/app/navigation';
import { LoginForm } from '../components/LoginForm';
import { SocialLogin } from '../components/SocialLogin';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = ({ email, password }) => {
    const loggedIn = login(email, password);
    const redirectTo = location.state?.from || getDashboardPath(loggedIn.role);
    navigate(redirectTo, { replace: true });
  };

  return (
    <div>
      <h2 style={{ marginBottom: '0.35rem' }}>Sign in to DriveEase</h2>
      <p className="text-sm text-muted" style={{ marginBottom: '1.25rem' }}>
        Access your bookings, fleet listings, and preferences.
      </p>

      <LoginForm onSubmit={handleLogin} />
      <SocialLogin />

      <div className="flex-between text-sm" style={{ marginTop: '1.25rem' }}>
        <Link to="/forgot-password" style={{ color: 'var(--color-primary)' }}>
          Forgot password?
        </Link>
        <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
          Create account
        </Link>
      </div>
    </div>
  );
}

export default Login;
