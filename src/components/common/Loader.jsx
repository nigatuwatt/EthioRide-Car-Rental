import { Spinner } from './Spinner';

export function Loader({ label = 'Loading...', fullHeight = false }) {
  return (
    <div
      className="flex-center"
      style={{
        flexDirection: 'column',
        gap: '0.75rem',
        padding: '2.5rem 1rem',
        minHeight: fullHeight ? '55vh' : 'auto',
      }}
    >
      <Spinner size={28} />
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}

export default Loader;
