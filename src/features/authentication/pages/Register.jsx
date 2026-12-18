import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { getDashboardPath } from '@/app/navigation';
import { RegisterForm } from '../components/RegisterForm';
import { SocialLogin } from '../components/SocialLogin';

export function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = (payload) => {
    const created = register(payload);
    navigate(getDashboardPath(created.role), { replace: true });
  };

  return (
    <div>
      <h2 style={{ marginBottom: '0.35rem' }}>Create your account</h2>
      <p className="text-sm text-muted" style={{ marginBottom: '1.25rem' }}>
        Join thousands of drivers and verified fleet owners.
      </p>

      <RegisterForm onSubmit={handleRegister} />
      <SocialLogin />

      <p className="text-sm text-muted" style={{ marginTop: '1.25rem', textAlign: 'center' }}>
        Already have an account?{' '}
        <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default Register;
