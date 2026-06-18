import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent } from '@/components/ui/card';
import { mockActivities } from '@/lib/mock-data/activities';
import { Activity } from 'lucide-react';

export default function FamilyActivitiesPage() {
  return (
    <>
      <PortalHeader title="Hoạt động" />
      <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 lg:p-8">
        {mockActivities.map((item) => (
          <Card key={item.id} className="overflow-hidden border-[var(--border)] bg-surface">
            <div className="flex h-36 items-center justify-center bg-accent/10">
              <Activity className="h-10 w-10 text-accent/50" />
            </div>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{item.date} · {item.time}</p>
              <h3 className="mt-1 text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-base text-muted-foreground">{item.description}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.location}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
