import { Printer } from 'lucide-react';
import { formatDate } from '@/utils/dateUtils';
import { useCurrency } from '@/context/CurrencyContext';
import { Button } from '@/components/common/Button';

export function Invoice({ booking }) {
  const { formatPrice } = useCurrency();

  if (!booking) return null;

  return (
    <div className="card card-body flex" style={{ flexDirection: 'column', gap: '1rem' }}>
      <div className="flex-between flex-wrap">
        <div>
          <h3>Tax Invoice {booking.invoiceNumber}</h3>
          <p className="text-xs text-muted">Issued on {formatDate(booking.createdAt)}</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Printer size={15} /> Print Invoice
        </Button>
      </div>

      <div className="grid grid-2 text-sm" style={{ gap: '0.75rem', paddingBlock: '0.75rem', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div>
          <p className="text-xs text-muted">Billed To</p>
          <p className="font-semibold">{booking.customerName}</p>
        </div>
        <div>
          <p className="text-xs text-muted">Vehicle</p>
          <p className="font-semibold">{booking.vehicleTitle}</p>
        </div>
        <div>
          <p className="text-xs text-muted">Rental Period</p>
          <p>
            {formatDate(booking.startDate)} – {formatDate(booking.endDate)} ({booking.days} days)
          </p>
        </div>
        <div>
          <p className="text-xs text-muted">Payment Method</p>
          <p style={{ textTransform: 'uppercase' }}>{booking.paymentMethod || 'CARD'}</p>
        </div>
      </div>

      <div className="flex-between font-bold text-lg">
        <span>Total Paid</span>
        <span>{formatPrice(booking.totalPrice)}</span>
      </div>
    </div>
  );
}

export default Invoice;
