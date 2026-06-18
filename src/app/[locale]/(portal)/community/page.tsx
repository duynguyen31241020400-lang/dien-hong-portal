'use client';

import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockCommunityActivities } from '@/lib/mock-data/activities';
import { Users } from 'lucide-react';

export default function CommunityDashboardPage() {
  const t = useTranslations('portal');

  const allParticipants = Array.from(
    new Set(mockCommunityActivities.flatMap((a) => a.participants))
  );

  return (
    <>
      <PortalHeader
        title={`${t('welcome')}, Cô Lan Hương`}
        subtitle="Trung tâm cộng đồng"
      />
      <div className="grid gap-6 p-6 lg:grid-cols-2 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Lịch hoạt động tuần này</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockCommunityActivities.map((activity) => (
              <div
                key={activity.id}
                className="border-b border-[var(--border)] pb-4 last:border-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-medium text-navy">{activity.title}</p>
                    <p className="text-base text-muted-foreground">
                      {activity.day} · {activity.time}
                    </p>
                  </div>
                  <span className="shrink-0 text-base text-accent">{activity.day}</span>
                </div>
                <p className="mt-2 text-base">
                  <span className="font-medium">Hỗ trợ:</span> {activity.supportNeeds}
                </p>
                <p className="mt-1 text-base text-muted-foreground">
                  {activity.participants.length} người tham gia
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Danh sách tham gia</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {allParticipants.map((name) => (
              <div
                key={name}
                className="flex items-center gap-3 border-b border-[var(--border)] py-3 last:border-0"
              >
                <Users className="h-5 w-5 text-accent" />
                <span className="text-base text-navy">{name}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
