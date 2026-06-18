import { Clock } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import type { Status } from './StatusBadge';

interface ScheduleItemProps {
  time: string;
  title: string;
  subtitle?: string;
  status?: Status;
  statusLabel?: string;
}

export function ScheduleItem({
  time,
  title,
  subtitle,
  status,
  statusLabel,
}: ScheduleItemProps) {
  return (
    <div className="flex items-start gap-3 border-b border-[var(--border)] py-3 last:border-0">
      <div className="flex items-center gap-1 text-sm font-medium text-accent">
        <Clock className="h-4 w-4" />
        {time}
      </div>
      <div className="flex-1">
        <p className="font-medium text-navy">{title}</p>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {status && statusLabel && <StatusBadge status={status} label={statusLabel} />}
    </div>
  );
}
