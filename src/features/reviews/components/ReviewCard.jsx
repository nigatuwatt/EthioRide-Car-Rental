import { formatDate } from '@/utils/dateUtils';
import { Avatar } from '@/components/common/Avatar';
import { RatingStars } from './RatingStars';

export function ReviewCard({ review }) {
  return (
    <div className="card card-body flex" style={{ flexDirection: 'column', gap: '0.65rem' }}>
      <div className="flex-between">
        <div className="flex" style={{ alignItems: 'center', gap: '0.65rem' }}>
          <Avatar name={review.userName} size={36} />
          <div>
            <p className="text-sm font-semibold">{review.userName}</p>
            <p className="text-xs text-muted">{formatDate(review.createdAt)}</p>
          </div>
        </div>
        <RatingStars rating={review.rating} />
      </div>
      <p className="text-sm">{review.comment}</p>
    </div>
  );
}

export default ReviewCard;
