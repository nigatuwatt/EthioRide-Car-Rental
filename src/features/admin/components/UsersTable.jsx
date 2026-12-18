import { DataTable } from '@/components/dashboard/DataTable';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Avatar } from '@/components/common/Avatar';

export function UsersTable({ users = [], onToggleStatus }) {
  const columns = [
    {
      key: 'name',
      label: 'User',
      render: (row) => (
        <div className="flex" style={{ alignItems: 'center', gap: '0.65rem' }}>
          <Avatar src={row.avatar} name={row.name} size={32} />
          <div>
            <p className="font-semibold text-sm">{row.name}</p>
            <p className="text-xs text-muted">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      label: 'Role',
      render: (row) => <Badge variant="primary">{row.role}</Badge>,
    },
    { key: 'city', label: 'City' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <Badge variant={row.status === 'suspended' ? 'danger' : 'success'}>{row.status}</Badge>
      ),
    },
    {
      key: 'actions',
      label: 'Action',
      render: (row) =>
        onToggleStatus && row.role !== 'admin' ? (
          <Button
            size="sm"
            variant={row.status === 'suspended' ? 'primary' : 'outline'}
            onClick={() => onToggleStatus(row)}
          >
            {row.status === 'suspended' ? 'Activate' : 'Suspend'}
          </Button>
        ) : null,
    },
  ];

  return <DataTable columns={columns} rows={users} emptyTitle="No users found" />;
}

export default UsersTable;
