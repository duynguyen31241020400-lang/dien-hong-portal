import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockActivities } from '@/lib/mock-data/activities';
import { Calendar, MapPin, Users } from 'lucide-react';

export default function CommunityActivitiesPage() {
  return (
    <>
      <PortalHeader title="Hoạt động cộng đồng" />
      <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-2 lg:p-8 xl:grid-cols-2">
        {mockActivities.map((activity) => (
          <Card key={activity.id} className="border-[var(--border)] bg-surface">
            <CardHeader>
              <CardTitle className="text-lg text-navy">{activity.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-base text-muted-foreground">{activity.description}</p>
              <div className="flex items-center gap-2 text-base">
                <Calendar className="h-4 w-4 text-accent" />
                <span>
                  {activity.date} · {activity.time}
                </span>
              </div>
              <div className="flex items-center gap-2 text-base">
                <MapPin className="h-4 w-4 text-accent" />
                <span>{activity.location}</span>
              </div>
              <div className="flex items-center gap-2 text-base">
                <Users className="h-4 w-4 text-accent" />
                <span>{activity.participants} người tham gia</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
