import { PAYMENT_METHODS } from '@/utils/constants';
import { Input } from '@/components/common/Input';

export function PaymentMethod({ selected, onSelect, cardLast4, onCardChange }) {
  return (
    <div className="card card-body flex" style={{ flexDirection: 'column', gap: '1rem' }}>
      <h3>Select Payment Method</h3>

      <div className="flex" style={{ flexDirection: 'column', gap: '0.65rem' }}>
        {PAYMENT_METHODS.map((method) => (
          <label
            key={method.id}
            className="flex-between"
            style={{
              padding: '0.9rem 1rem',
              borderRadius: 'var(--radius-sm)',
              border: selected === method.id ? '2px solid var(--color-primary)' : '1px solid var(--border-color)',
              backgroundColor: selected === method.id ? 'var(--color-primary-soft)' : 'transparent',
              cursor: 'pointer',
            }}
          >
            <div className="flex" style={{ alignItems: 'center', gap: '0.75rem' }}>
              <input
                type="radio"
                name="payment-method"
                checked={selected === method.id}
                onChange={() => onSelect(method.id)}
              />
              <div>
                <p className="font-semibold text-sm">{method.label}</p>
                <p className="text-xs text-muted">{method.description}</p>
              </div>
            </div>
          </label>
        ))}
      </div>

      {selected === 'card' && (
        <div className="grid grid-2" style={{ gap: '0.75rem', paddingTop: '0.5rem' }}>
          <Input
            label="Card Number"
            defaultValue={`4242 •••• •••• ${cardLast4 || '4242'}`}
            onChange={(e) => onCardChange?.(e.target.value.slice(-4))}
          />
          <Input label="Cardholder Name" defaultValue="Alex Mercer" />
          <Input label="Expiry" defaultValue="09/29" />
          <Input label="CVC" defaultValue="842" />
        </div>
      )}
    </div>
  );
}

export default PaymentMethod;
