import { Star } from 'lucide-react';

export function RatingStars({ rating = 5, interactive = false, onChange, size = 16 }) {
  return (
    <div className="flex" style={{ gap: '0.2rem', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map((star) => {
        const active = star <= Math.round(rating);
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange?.(star)}
            style={{ cursor: interactive ? 'pointer' : 'default', padding: 0, display: 'inline-flex' }}
            aria-label={`${star} stars`}
          >
            <Star
              size={size}
              fill={active ? '#f59e0b' : 'none'}
              color={active ? '#f59e0b' : 'var(--border-strong)'}
            />
          </button>
        );
      })}
    </div>
  );
}

export default RatingStars;
