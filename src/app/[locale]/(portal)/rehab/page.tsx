'use client';

import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { ScheduleItem } from '@/components/portal/ScheduleItem';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockTherapySessions } from '@/lib/mock-data/schedules';
import { mockRehabProgress } from '@/lib/mock-data/admin-stats';

export default function RehabDashboardPage() {
  const t = useTranslations('portal');
  const ts = useTranslations('status');

  return (
    <>
      <PortalHeader
        title={`${t('welcome')}, PT. Hoàng Anh`}
        subtitle="Trung tâm phục hồi chức năng"
      />
      <div className="p-6 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-[var(--border)] bg-surface">
            <CardHeader>
              <CardTitle className="text-lg text-navy">Buổi trị liệu hôm nay</CardTitle>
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

          <Card className="border-[var(--border)] bg-surface">
            <CardHeader>
              <CardTitle className="text-lg text-navy">Ghi chú vận động</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockRehabProgress.map((item) => (
                <div
                  key={item.residentId}
                  className="border-b border-[var(--border)] pb-4 last:border-0"
                >
                  <p className="text-base font-medium text-navy">{item.name}</p>
                  <p className="mt-1 text-base text-muted-foreground">{item.notes}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6 border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Tiến độ phục hồi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {mockRehabProgress.map((item) => {
              const sessionPercent = Math.round(
                (item.sessionsCompleted / item.sessionsTotal) * 100
              );
              return (
                <div key={item.residentId}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-base font-medium text-navy">{item.name}</span>
                    <span className="text-base text-muted-foreground">
                      {item.sessionsCompleted}/{item.sessionsTotal} buổi
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <div className="mb-1 flex justify-between text-base">
                        <span>Điểm vận động</span>
                        <span>{item.mobilityScore}%</span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-accent transition-all"
                          style={{ width: `${item.mobilityScore}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between text-base">
                        <span>Buổi hoàn thành</span>
                        <span>{sessionPercent}%</span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-navy transition-all"
                          style={{ width: `${sessionPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
