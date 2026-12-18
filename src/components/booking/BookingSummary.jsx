import { Calendar, MapPin } from 'lucide-react';
import { formatDate } from '@/utils/dateUtils';
import { PriceBreakdown } from './PriceBreakdown';
import { calculatePriceBreakdown } from '@/utils/priceUtils';

export function BookingSummary({ booking, vehicle }) {
  const breakdown =
    booking?.breakdown ||
    calculatePriceBreakdown({
      dailyRate: booking?.dailyRate || vehicle?.pricePerDay || 0,
      days: booking?.days || 1,
      includeInsurance: booking?.includeInsurance ?? true,
    });

  return (
    <div className="card card-body flex" style={{ flexDirection: 'column', gap: '1rem' }}>
      <h3>Booking Summary</h3>
      <div className="flex" style={{ gap: '0.9rem', alignItems: 'center' }}>
        <img
          src={vehicle?.image || booking?.vehicleImage || '/images/placeholders/car-placeholder.svg'}
          alt={vehicle ? `${vehicle.make} ${vehicle.model}` : booking?.vehicleTitle}
          style={{ width: 96, height: 64, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
        />
        <div>
          <h4>{vehicle ? `${vehicle.make} ${vehicle.model}` : booking?.vehicleTitle}</h4>
          <p className="text-xs text-muted">{vehicle?.category || 'Rental Vehicle'}</p>
        </div>
      </div>

      <div className="flex" style={{ flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem' }}>
        <div className="flex" style={{ gap: '0.5rem', alignItems: 'center' }}>
          <Calendar size={16} color="var(--color-primary)" />
          <span>
            {formatDate(booking?.startDate)} → {formatDate(booking?.endDate)} ({breakdown.days} days)
          </span>
        </div>
        <div className="flex" style={{ gap: '0.5rem', alignItems: 'center' }}>
          <MapPin size={16} color="var(--color-primary)" />
          <span>{booking?.pickupLocation}</span>
        </div>
      </div>

      <PriceBreakdown breakdown={breakdown} />
    </div>
  );
}

export default BookingSummary;
