import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { ScheduleItem } from '@/components/portal/ScheduleItem';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockTherapySessions } from '@/lib/mock-data/schedules';

export default function RehabSchedulePage() {
  const ts = useTranslations('status');

  return (
    <>
      <PortalHeader title="Lịch trình trị liệu" />
      <div className="p-6 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Toàn bộ lịch hôm nay</CardTitle>
          </CardHeader>
          <CardContent>
            {mockTherapySessions.map((session) => (
              <ScheduleItem
                key={session.id}
                time={session.time}
                title={session.resident}
                subtitle={session.sessionType}
                status={session.status}
                statusLabel={ts(session.status.toLowerCase() as 'pending' | 'approved' | 'completed')}
              />
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
