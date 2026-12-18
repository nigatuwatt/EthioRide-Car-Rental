import { Link } from 'react-router-dom';
import { Calendar, CreditCard, MapPin } from 'lucide-react';
import { formatDate } from '@/utils/dateUtils';
import { useCurrency } from '@/context/CurrencyContext';
import { BookingStatus } from './BookingStatus';

export function BookingCard({ booking, onCancel }) {
  const { formatPrice } = useCurrency();

  return (
    <div className="card card-body flex" style={{ flexDirection: 'column', gap: '0.9rem' }}>
      <div className="flex-between flex-wrap" style={{ gap: '0.75rem' }}>
        <div className="flex" style={{ gap: '0.85rem', alignItems: 'center' }}>
          <img
            src={booking.vehicleImage || '/images/placeholders/car-placeholder.svg'}
            alt={booking.vehicleTitle}
            style={{ width: 92, height: 60, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
          />
          <div>
            <h4>{booking.vehicleTitle}</h4>
            <p className="text-xs text-muted">Ref: {booking.id} • Invoice {booking.invoiceNumber}</p>
          </div>
        </div>
        <BookingStatus status={booking.status} />
      </div>

      <div className="grid grid-3 text-sm" style={{ gap: '0.65rem' }}>
        <div className="flex" style={{ alignItems: 'center', gap: '0.45rem' }}>
          <Calendar size={15} color="var(--color-primary)" />
          <span>
            {formatDate(booking.startDate)} → {formatDate(booking.endDate)}
          </span>
        </div>
        <div className="flex" style={{ alignItems: 'center', gap: '0.45rem' }}>
          <MapPin size={15} color="var(--color-primary)" />
          <span>{booking.pickupLocation}</span>
        </div>
        <div className="flex" style={{ alignItems: 'center', gap: '0.45rem' }}>
          <CreditCard size={15} color="var(--color-primary)" />
          <span className="font-semibold">{formatPrice(booking.totalPrice)}</span>
        </div>
      </div>

      <div className="flex gap-1 flex-wrap">
        <Link to={`/bookings/${booking.id}`} className="btn btn-outline btn-sm">
          View Details
        </Link>
        {booking.paymentStatus !== 'paid' && booking.status !== 'cancelled' && (
          <Link to={`/payment/${booking.id}`} className="btn btn-primary btn-sm">
            Complete Payment
          </Link>
        )}
        {onCancel && booking.status !== 'cancelled' && booking.status !== 'completed' && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ color: 'var(--color-danger)' }}
            onClick={() => onCancel(booking)}
          >
            Cancel Booking
          </button>
        )}
      </div>
    </div>
  );
}

export default BookingCard;
