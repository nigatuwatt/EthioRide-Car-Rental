import { useState } from 'react';
import { reviewService } from '@/features/reviews/services/reviewService';
import { useNotifications } from '@/context/NotificationContext';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { DataTable } from '@/components/dashboard/DataTable';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';

export function ManageReviews() {
  const [reviews, setReviews] = useState(() => reviewService.getAll());
  const { notify } = useNotifications();

  const handleToggle = (row) => {
    const nextStatus = row.status === 'hidden' ? 'published' : 'hidden';
    setReviews(reviewService.updateStatus(row.id, nextStatus));
    notify({ title: 'Review Moderated', message: `Review ${row.id} is now ${nextStatus}.` });
  };

  const handleDelete = (id) => {
    setReviews(reviewService.remove(id));
    notify({ title: 'Review Deleted', message: 'Review permanently removed.' });
  };

  const columns = [
    { key: 'userName', label: 'Reviewer' },
    { key: 'rating', label: 'Rating', render: (row) => `${row.rating} ★` },
    { key: 'comment', label: 'Comment' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <Badge variant={row.status === 'hidden' ? 'warning' : 'success'}>{row.status}</Badge>
      ),
    },
    {
      key: 'actions',
      label: 'Moderation',
      render: (row) => (
        <div className="flex gap-1">
          <Button size="sm" variant="outline" onClick={() => handleToggle(row)}>
            {row.status === 'hidden' ? 'Publish' : 'Hide'}
          </Button>
          <Button size="sm" variant="danger" onClick={() => handleDelete(row.id)}>
            Remove
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <DashboardHeader title="Manage Reviews" subtitle="Moderate renter ratings and feedback." />
      <DataTable columns={columns} rows={reviews} />
    </div>
  );
}

export default ManageReviews;
