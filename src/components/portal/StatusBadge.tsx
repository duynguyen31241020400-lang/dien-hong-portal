export type Status =
  | 'Pending'
  | 'Approved'
  | 'Completed'
  | 'Urgent'
  | 'Stable'
  | 'Monitoring'
  | 'Critical';

const statusStyles: Record<Status, string> = {
  Pending: 'bg-amber-100 text-amber-800',
  Approved: 'bg-emerald-100 text-emerald-800',
  Completed: 'bg-gray-100 text-gray-700',
  Urgent: 'bg-red-100 text-red-800',
  Stable: 'bg-emerald-100 text-emerald-800',
  Monitoring: 'bg-amber-100 text-amber-800',
  Critical: 'bg-red-100 text-red-800',
};

interface StatusBadgeProps {
  status: Status;
  label: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${statusStyles[status]}`}
    >
      {label}
    </span>
  );
}
