import { Search } from 'lucide-react';
import { Button } from '@/components/common/Button';

export function CarSearchBar({
  value = '',
  onChange,
  onSubmit,
  placeholder = 'Search by make, model, city, or category...',
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(value);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-1" style={{ width: '100%' }}>
      <div style={{ position: 'relative', flex: 1 }}>
        <Search
          size={18}
          style={{
            position: 'absolute',
            left: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
          }}
        />
        <input
          type="text"
          className="form-control"
          style={{ paddingLeft: '2.4rem' }}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
        />
      </div>
      {onSubmit && (
        <Button type="submit" variant="primary">
          Search
        </Button>
      )}
    </form>
  );
}

export default CarSearchBar;
