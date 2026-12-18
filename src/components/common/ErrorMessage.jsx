import { AlertCircle } from 'lucide-react';

export function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <div
      className="flex"
      style={{
        alignItems: 'center',
        gap: '0.6rem',
        padding: '0.75rem 1rem',
        borderRadius: 'var(--radius-sm)',
        backgroundColor: 'var(--color-danger-soft)',
        color: 'var(--color-danger)',
        fontSize: '0.875rem',
        fontWeight: 500,
      }}
      role="alert"
    >
      <AlertCircle size={18} />
      <span>{message}</span>
    </div>
  );
}

export default ErrorMessage;
