import { useCurrency } from '@/context/CurrencyContext';

export function PriceBreakdown({ breakdown }) {
  const { formatPrice } = useCurrency();

  if (!breakdown) return null;

  return (
    <div className="flex" style={{ flexDirection: 'column', gap: '0.6rem', fontSize: '0.92rem' }}>
      <div className="flex-between">
        <span className="text-muted">
          {formatPrice(breakdown.dailyRate)} × {breakdown.days} day{breakdown.days > 1 ? 's' : ''}
        </span>
        <span>{formatPrice(breakdown.baseSubtotal)}</span>
      </div>
      {breakdown.insuranceTotal > 0 && (
        <div className="flex-between">
          <span className="text-muted">Full Protection Insurance</span>
          <span>{formatPrice(breakdown.insuranceTotal)}</span>
        </div>
      )}
      <div className="flex-between">
        <span className="text-muted">Platform Service Fee</span>
        <span>{formatPrice(breakdown.serviceFee)}</span>
      </div>
      <div className="flex-between">
        <span className="text-muted">Taxes & Local Fees</span>
        <span>{formatPrice(breakdown.tax)}</span>
      </div>
      <div
        className="flex-between font-bold text-lg"
        style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginTop: '0.25rem' }}
      >
        <span>Total</span>
        <span>{formatPrice(breakdown.total)}</span>
      </div>
    </div>
  );
}

export default PriceBreakdown;
