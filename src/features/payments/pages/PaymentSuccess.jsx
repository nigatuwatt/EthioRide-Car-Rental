import { Link, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useBookings } from '@/hooks/useBookings';
import { Invoice } from '../components/Invoice';

export function PaymentSuccess() {
  const { bookingId } = useParams();
  const { getBookingById } = useBookings();
  const booking = getBookingById(bookingId);

  return (
    <div className="container section" style={{ maxWidth: 740 }}>
      <div className="card card-body flex-center" style={{ flexDirection: 'column', textAlign: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <CheckCircle2 size={50} color="var(--color-success)" />
        <h1>Payment Successful</h1>
        <p className="text-muted">
          Your payment has been authorized and your vehicle is reserved for pickup.
        </p>
        <div className="flex gap-1 flex-wrap" style={{ marginTop: '0.5rem' }}>
          <Link to={`/bookings/confirmation/${bookingId}`} className="btn btn-primary">
            View Confirmation Pass
          </Link>
          <Link to="/payments/history" className="btn btn-outline">
            Payment History
          </Link>
        </div>
      </div>

      <Invoice booking={booking} />
    </div>
  );
}

export default PaymentSuccess;
