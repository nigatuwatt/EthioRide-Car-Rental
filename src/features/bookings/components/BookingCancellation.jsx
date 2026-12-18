import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';

export function BookingCancellation({ booking, onConfirmCancel }) {
  const [open, setOpen] = useState(false);

  if (!booking || booking.status === 'cancelled' || booking.status === 'completed') {
    return null;
  }

  return (
    <>
      <Button variant="danger" size="sm" onClick={() => setOpen(true)}>
        Cancel Reservation
      </Button>
      <ConfirmDialog
        isOpen={open}
        title="Cancel Reservation?"
        message={`Are you sure you want to cancel booking ${booking.id} for ${booking.vehicleTitle}?`}
        confirmLabel="Yes, Cancel Booking"
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          setOpen(false);
          onConfirmCancel?.(booking.id);
        }}
      />
    </>
  );
}

export default BookingCancellation;
