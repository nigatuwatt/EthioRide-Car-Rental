import { useState } from 'react';
import { addDaysISO, calculateDays, getTodayISO } from '@/utils/dateUtils';
import { calculatePriceBreakdown } from '@/utils/priceUtils';
import { validateBookingDates } from '@/utils/validationUtils';
import { DatePicker } from './DatePicker';
import { LocationPicker } from './LocationPicker';
import { PriceBreakdown } from './PriceBreakdown';
import { Button } from '@/components/common/Button';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { locations } from '@/data/locations';

export function BookingForm({ vehicle, onSubmit, submitLabel = 'Continue to Checkout' }) {
  const defaultLoc = `${locations[0].city} — ${locations[0].hub}`;
  const [pickupLocation, setPickupLocation] = useState(defaultLoc);
  const [dropoffLocation, setDropoffLocation] = useState(defaultLoc);
  const [startDate, setStartDate] = useState(addDaysISO(null, 1));
  const [endDate, setEndDate] = useState(addDaysISO(null, 4));
  const [includeInsurance, setIncludeInsurance] = useState(true);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const days = calculateDays(startDate, endDate);
  const breakdown = calculatePriceBreakdown({
    dailyRate: vehicle.pricePerDay,
    days,
    includeInsurance,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const dateError = validateBookingDates(startDate, endDate);
    if (dateError) {
      setError(dateError);
      return;
    }
    setError('');
    onSubmit?.({
      pickupLocation,
      dropoffLocation,
      startDate,
      endDate,
      includeInsurance,
      notes,
      days,
      breakdown,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card card-body flex" style={{ flexDirection: 'column', gap: '1rem' }}>
      <h3>Reserve This Vehicle</h3>
      <ErrorMessage message={error} />

      <LocationPicker label="Pickup Hub" value={pickupLocation} onChange={setPickupLocation} />
      <LocationPicker label="Return Hub" value={dropoffLocation} onChange={setDropoffLocation} />

      <div className="grid grid-2" style={{ gap: '0.75rem' }}>
        <DatePicker label="Pickup Date" value={startDate} min={getTodayISO()} onChange={setStartDate} />
        <DatePicker label="Return Date" value={endDate} min={startDate || getTodayISO()} onChange={setEndDate} />
      </div>

      <label className="flex" style={{ alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={includeInsurance}
          onChange={(e) => setIncludeInsurance(e.target.checked)}
        />
        <span className="text-sm">Include Full Coverage Insurance ($18/day)</span>
      </label>

      <div className="form-group">
        <label htmlFor="booking-notes" className="form-label">
          Special Requests (Optional)
        </label>
        <textarea
          id="booking-notes"
          rows={2}
          className="form-control"
          placeholder="Child seat, airport arrival flight number..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <PriceBreakdown breakdown={breakdown} />

      <Button type="submit" size="lg" disabled={!vehicle.available}>
        {vehicle.available ? submitLabel : 'Currently Unavailable'}
      </Button>
    </form>
  );
}

export default BookingForm;
