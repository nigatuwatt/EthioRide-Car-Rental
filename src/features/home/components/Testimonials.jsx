import { initialReviews } from '@/data/reviews';
import { ReviewCard } from '@/features/reviews/components/ReviewCard';

export function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Driver Stories</h2>
            <p className="text-muted">Verified feedback from recent DriveEase renters.</p>
          </div>
        </div>
        <div className="grid grid-2">
          {initialReviews.slice(0, 4).map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
