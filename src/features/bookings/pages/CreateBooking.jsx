import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useVehicles } from '@/hooks/useVehicles';
import { useBookings } from '@/hooks/useBookings';
import { useAuth } from '@/hooks/useAuth';
import { BookingForm } from '@/components/booking/BookingForm';
import { BookingSummary } from '@/components/booking/BookingSummary';
import { EmptyState } from '@/components/common/EmptyState';

export function CreateBooking() {
  const { vehicleId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { getVehicleById } = useVehicles();
  const { createBooking } = useBookings();
  const { user } = useAuth();

  const vehicle = getVehicleById(vehicleId);

  if (!vehicle) {
    return (
      <div className="container section">
        <EmptyState
          title="Vehicle not found"
          description="Select an available vehicle before creating a reservation."
          action={
            <Link to="/vehicles" className="btn btn-primary">
              Browse Vehicles
            </Link>
          }
        />
      </div>
    );
  }

  const handleSubmit = (draft) => {
    const created = createBooking({
      vehicleId: vehicle.id,
      vehicleTitle: `${vehicle.make} ${vehicle.model}`,
      vehicleImage: vehicle.image,
      customerId: user?.id || 'usr-customer-1',
      customerName: user?.name || 'Guest Driver',
      providerId: vehicle.providerId,
      pickupLocation: draft.pickupLocation,
      dropoffLocation: draft.dropoffLocation,
      startDate: draft.startDate,
      endDate: draft.endDate,
      days: draft.days,
      dailyRate: vehicle.pricePerDay,
      includeInsurance: draft.includeInsurance,
      totalPrice: draft.breakdown.total,
      notes: draft.notes,
    });
    navigate(`/payment/${created.id}`);
  };

  return (
    <div className="container section">
      <h1 style={{ marginBottom: '0.35rem' }}>Complete Your Reservation</h1>
      <p className="text-muted" style={{ marginBottom: '1.75rem' }}>
        Review pickup details and confirm dates before proceeding to secure payment.
      </p>

      <div className="detail-layout">
        <BookingForm
          vehicle={vehicle}
          onSubmit={handleSubmit}
          submitLabel="Proceed to Payment"
        />
        <BookingSummary booking={state?.bookingDraft} vehicle={vehicle} />
      </div>
    </div>
  );
}

export default CreateBooking;
