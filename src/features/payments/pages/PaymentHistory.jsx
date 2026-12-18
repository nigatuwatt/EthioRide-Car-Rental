import { paymentService } from '../services/paymentService';
import { useCurrency } from '@/context/CurrencyContext';
import { formatDate } from '@/utils/dateUtils';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { DataTable } from '@/components/dashboard/DataTable';
import { Badge } from '@/components/common/Badge';

export function PaymentHistory() {
  const payments = paymentService.getAll();
  const { formatPrice } = useCurrency();

  const columns = [
    { key: 'invoiceNumber', label: 'Invoice' },
    { key: 'vehicleTitle', label: 'Vehicle' },
    {
      key: 'method',
      label: 'Method',
      render: (row) => <span style={{ textTransform: 'uppercase' }}>{row.method}</span>,
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (row) => <span className="font-semibold">{formatPrice(row.amount)}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge variant="success">{row.status}</Badge>,
    },
    {
      key: 'paidAt',
      label: 'Date',
      render: (row) => formatDate(row.paidAt),
    },
  ];

  return (
    <div className="container section">
      <DashboardHeader
        title="Payment History"
        subtitle="All completed rental invoices and transaction records."
      />
      <DataTable columns={columns} rows={payments} emptyTitle="No payment history yet" />
    </div>
  );
}

export default PaymentHistory;
