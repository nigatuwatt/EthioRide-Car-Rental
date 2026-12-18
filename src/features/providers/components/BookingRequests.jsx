import { Button } from '@/components/common/Button';
import { BookingStatus } from '@/features/bookings/components/BookingStatus';
import { formatDate } from '@/utils/dateUtils';
import { useCurrency } from '@/context/CurrencyContext';

export function BookingRequests({ bookings = [], onApprove, onDecline }) {
  const { formatPrice } = useCurrency();

  if (!bookings.length) {
    return <p className="text-sm text-muted">No incoming booking requests right now.</p>;
  }

  return (
    <div className="flex" style={{ flexDirection: 'column', gap: '0.85rem' }}>
      {bookings.map((b) => (
        <div key={b.id} className="card card-body flex-between flex-wrap" style={{ gap: '0.75rem' }}>
          <div>
            <div className="flex gap-1" style={{ alignItems: 'center', marginBottom: 4 }}>
              <h4>{b.vehicleTitle}</h4>
              <BookingStatus status={b.status} />
            </div>
            <p className="text-xs text-muted">
              Renter: {b.customerName} • {formatDate(b.startDate)} → {formatDate(b.endDate)} •{' '}
              <strong>{formatPrice(b.totalPrice)}</strong>
            </p>
          </div>
          {b.status === 'pending' && (
            <div className="flex gap-1">
              <Button size="sm" onClick={() => onApprove?.(b.id)}>
                Approve
              </Button>
              <Button size="sm" variant="outline" onClick={() => onDecline?.(b.id)}>
                Decline
              </Button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default BookingRequests;
