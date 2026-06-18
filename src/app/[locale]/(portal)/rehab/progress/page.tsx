import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockRehabProgress } from '@/lib/mock-data/admin-stats';

export default function RehabProgressPage() {
  return (
    <>
      <PortalHeader title="Theo dõi tiến độ" />
      <div className="p-6 lg:p-8">
        <div className="grid gap-4">
          {mockRehabProgress.map((item) => {
            const sessionPercent = Math.round(
              (item.sessionsCompleted / item.sessionsTotal) * 100
            );
            return (
              <Card key={item.residentId} className="border-[var(--border)] bg-surface">
                <CardHeader>
                  <CardTitle className="text-lg text-navy">{item.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-base text-muted-foreground">{item.notes}</p>
                  <div>
                    <div className="mb-1 flex justify-between text-base">
                      <span>Điểm vận động</span>
                      <span className="font-medium">{item.mobilityScore}%</span>
                    </div>
                    <div className="h-4 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: `${item.mobilityScore}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-base">
                      <span>Buổi trị liệu</span>
                      <span className="font-medium">
                        {item.sessionsCompleted}/{item.sessionsTotal} ({sessionPercent}%)
                      </span>
                    </div>
                    <div className="h-4 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-navy"
                        style={{ width: `${sessionPercent}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </>
  );
}
