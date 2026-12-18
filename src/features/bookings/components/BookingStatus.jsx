import { Badge } from '@/components/common/Badge';

const STATUS_VARIANTS = {
  pending: 'warning',
  confirmed: 'primary',
  active: 'success',
  completed: 'success',
  cancelled: 'danger',
};

export function BookingStatus({ status = 'pending' }) {
  return <Badge variant={STATUS_VARIANTS[status] || 'neutral'}>{status}</Badge>;
}

export default BookingStatus;
