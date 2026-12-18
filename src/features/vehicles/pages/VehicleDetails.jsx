import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, ShieldCheck, Star } from 'lucide-react';
import { useVehicles } from '@/hooks/useVehicles';
import { useAuth } from '@/hooks/useAuth';
import { useCurrency } from '@/context/CurrencyContext';
import { useNotifications } from '@/context/NotificationContext';
import { reviewService } from '@/features/reviews/services/reviewService';
import { CarGallery } from '@/components/cars/CarGallery';
import { CarSpecifications } from '@/components/cars/CarSpecifications';
import { CarFeatures } from '@/components/cars/CarFeatures';
import { BookingForm } from '@/components/booking/BookingForm';
import { VehicleAvailability } from '../components/VehicleAvailability';
import { ReviewCard } from '@/features/reviews/components/ReviewCard';
import { ReviewForm } from '@/features/reviews/components/ReviewForm';
import { Badge } from '@/components/common/Badge';
import { EmptyState } from '@/components/common/EmptyState';

export function VehicleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getVehicleById } = useVehicles();
  const { user } = useAuth();
  const { formatPrice } = useCurrency();
  const { notify } = useNotifications();

  const vehicle = getVehicleById(id);
  const [reviews, setReviews] = useState(() => reviewService.getByVehicle(id));

  if (!vehicle) {
    return (
      <div className="container section">
        <EmptyState
          title="Vehicle not found"
          description="This listing may have been removed or is no longer available."
          action={
            <Link to="/vehicles" className="btn btn-primary">
              Back to Fleet
            </Link>
          }
        />
      </div>
    );
  }

  const handleProceedToBooking = (draft) => {
    navigate(`/booking/new/${vehicle.id}`, { state: { bookingDraft: draft } });
  };

  const handleAddReview = ({ rating, comment }) => {
    if (!user) {
      notify({ title: 'Sign in required', message: 'Please sign in to submit a review.', type: 'warning' });
      return;
    }
    const created = reviewService.create({
      vehicleId: vehicle.id,
      userId: user.id,
      userName: user.name,
      rating,
      comment,
    });
    setReviews((prev) => [created, ...prev]);
    notify({ title: 'Review Published', message: 'Thank you for rating this vehicle!', type: 'success' });
  };

  return (
    <div className="container section">
      <Link to="/vehicles" className="btn btn-ghost btn-sm" style={{ marginBottom: '1rem' }}>
        <ArrowLeft size={16} /> Back to Vehicles
      </Link>

      <div className="detail-layout">
        <div className="flex" style={{ flexDirection: 'column', gap: '1.5rem' }}>
          <CarGallery images={vehicle.gallery || [vehicle.image]} title={`${vehicle.make} ${vehicle.model}`} />

          <div className="card card-body">
            <div className="flex-between flex-wrap" style={{ marginBottom: '0.75rem' }}>
              <div>
                <div className="flex gap-1" style={{ alignItems: 'center', marginBottom: '0.35rem' }}>
                  <Badge variant="primary">{vehicle.category}</Badge>
                  <Badge variant="neutral">{vehicle.year}</Badge>
                </div>
                <h1>
                  {vehicle.make} {vehicle.model}
                </h1>
                <p className="text-sm text-muted flex" style={{ alignItems: 'center', gap: '0.35rem', marginTop: 4 }}>
                  <MapPin size={15} /> {vehicle.location} • Hosted by {vehicle.providerName}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="flex" style={{ alignItems: 'center', justifyContent: 'flex-end', gap: '0.3rem' }}>
                  <Star size={18} fill="#f59e0b" color="#f59e0b" />
                  <span className="font-bold">{vehicle.rating}</span>
                  <span className="text-xs text-muted">({reviews.length} reviews)</span>
                </div>
                <p className="font-bold" style={{ fontSize: '1.5rem', marginTop: '0.25rem' }}>
                  {formatPrice(vehicle.pricePerDay)}
                  <span className="text-xs text-muted"> / day</span>
                </p>
              </div>
            </div>

            <p>{vehicle.description}</p>
          </div>

          <CarSpecifications vehicle={vehicle} />
          <CarFeatures features={vehicle.features} />
          <VehicleAvailability vehicle={vehicle} />

          <div className="flex" style={{ flexDirection: 'column', gap: '1rem' }}>
            <h3>Customer Reviews ({reviews.length})</h3>
            <ReviewForm onSubmit={handleAddReview} />
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>

        <div style={{ position: 'sticky', top: '92px' }}>
          <BookingForm vehicle={vehicle} onSubmit={handleProceedToBooking} />
          <div className="card card-body flex" style={{ gap: '0.6rem', alignItems: 'center', marginTop: '1rem' }}>
            <ShieldCheck size={20} color="var(--color-success)" />
            <p className="text-xs text-muted">
              Every DriveEase rental includes 24/7 roadside assistance and verified safety inspection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VehicleDetails;
