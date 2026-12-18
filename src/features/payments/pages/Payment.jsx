import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useBookings } from '@/hooks/useBookings';
import { useCurrency } from '@/context/CurrencyContext';
import { paymentService } from '../services/paymentService';
import { PaymentMethod } from '../components/PaymentMethod';
import { PaymentSummary } from '../components/PaymentSummary';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/EmptyState';

export function Payment() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { getBookingById, markBookingPaid } = useBookings();
  const { formatPrice } = useCurrency();
  const [method, setMethod] = useState('card');
  const [cardLast4, setCardLast4] = useState('4242');

  const booking = getBookingById(bookingId);

  if (!booking) {
    return (
      <div className="container section">
        <EmptyState
          title="Booking not found"
          description="Select an existing reservation to complete checkout."
          action={
            <Link to="/bookings" className="btn btn-primary">
              Go to Bookings
            </Link>
          }
        />
      </div>
    );
  }

  const handlePay = () => {
    markBookingPaid(booking.id, method);
    paymentService.recordPayment({
      bookingId: booking.id,
      invoiceNumber: booking.invoiceNumber,
      vehicleTitle: booking.vehicleTitle,
      amount: booking.totalPrice,
      method,
    });
    navigate(`/payment/success/${booking.id}`);
  };

  return (
    <div className="container section">
      <h1 style={{ marginBottom: '0.35rem' }}>Secure Checkout</h1>
      <p className="text-muted" style={{ marginBottom: '1.75rem' }}>
        Encrypted payment processing for reservation <strong>{booking.id}</strong>.
      </p>

      <div className="detail-layout">
        <div className="flex" style={{ flexDirection: 'column', gap: '1rem' }}>
          <PaymentMethod
            selected={method}
            onSelect={setMethod}
            cardLast4={cardLast4}
            onCardChange={setCardLast4}
          />
          <Button size="lg" onClick={handlePay}>
            <Lock size={17} /> Pay {formatPrice(booking.totalPrice)} Now
          </Button>
        </div>

        <PaymentSummary booking={booking} />
      </div>
    </div>
  );
}

export default Payment;
