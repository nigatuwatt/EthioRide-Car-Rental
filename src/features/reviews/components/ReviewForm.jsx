import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { RatingStars } from './RatingStars';
import { ErrorMessage } from '@/components/common/ErrorMessage';

export function ReviewForm({ onSubmit }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return setError('Please write a brief review.');
    setError('');
    onSubmit?.({ rating, comment });
    setComment('');
    setRating(5);
  };

  return (
    <form onSubmit={handleSubmit} className="card card-body flex" style={{ flexDirection: 'column', gap: '0.85rem' }}>
      <h4>Leave a Review</h4>
      <ErrorMessage message={error} />
      <div className="flex" style={{ alignItems: 'center', gap: '0.75rem' }}>
        <span className="text-sm text-muted">Your Rating:</span>
        <RatingStars rating={rating} interactive onChange={setRating} size={20} />
      </div>
      <textarea
        rows={3}
        className="form-control"
        placeholder="Share your pickup experience, vehicle condition, and comfort..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <div>
        <Button type="submit" size="sm">
          Submit Review
        </Button>
      </div>
    </form>
  );
}

export default ReviewForm;
