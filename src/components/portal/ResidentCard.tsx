import { User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { StatusBadge } from './StatusBadge';
import type { Resident } from '@/lib/mock-data/residents';
import type { Status } from './StatusBadge';

interface ResidentCardProps {
  resident: Resident;
  statusLabel: string;
}

export function ResidentCard({ resident, statusLabel }: ResidentCardProps) {
  return (
    <Card className="border-[var(--border)] bg-surface shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
            <User className="h-8 w-8 text-accent" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-navy">{resident.name}</h3>
            <p className="text-base text-muted-foreground">
              {resident.room} · {resident.age} tuổi
            </p>
            <div className="mt-2">
              <StatusBadge status={resident.status as Status} label={statusLabel} />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
