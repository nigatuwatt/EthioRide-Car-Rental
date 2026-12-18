import { CheckCircle2, Circle } from 'lucide-react';

const STEPS = ['pending', 'confirmed', 'active', 'completed'];

export function BookingTimeline({ status = 'pending' }) {
  if (status === 'cancelled') {
    return (
      <div className="card card-body" style={{ borderLeft: '4px solid var(--color-danger)' }}>
        <p className="font-semibold" style={{ color: 'var(--color-danger)' }}>
          Reservation Cancelled
        </p>
        <p className="text-xs text-muted">No further charges will be applied.</p>
      </div>
    );
  }

  const currentIdx = Math.max(0, STEPS.indexOf(status));

  return (
    <div className="card card-body">
      <h4 style={{ marginBottom: '1rem' }}>Reservation Timeline</h4>
      <div className="grid grid-4" style={{ gap: '0.75rem' }}>
        {STEPS.map((step, idx) => {
          const done = idx <= currentIdx;
          return (
            <div key={step} className="flex" style={{ alignItems: 'center', gap: '0.5rem' }}>
              {done ? (
                <CheckCircle2 size={18} color="var(--color-success)" />
              ) : (
                <Circle size={18} color="var(--border-strong)" />
              )}
              <span
                className="text-sm font-semibold"
                style={{
                  textTransform: 'capitalize',
                  color: done ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BookingTimeline;
