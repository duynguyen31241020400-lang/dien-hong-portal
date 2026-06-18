'use client';

import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockVisits } from '@/lib/mock-data/schedules';
import { StatusBadge } from '@/components/portal/StatusBadge';
import type { Status } from '@/components/portal/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function VisitsPage() {
  const t = useTranslations('portal');
  const ts = useTranslations('status');

  const statusMap: Record<string, Status> = {
    Pending: 'Pending',
    Approved: 'Approved',
    Completed: 'Completed',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t('request_sent'));
  };

  return (
    <>
      <PortalHeader title="Lịch tham" />
      <div className="grid gap-6 p-6 lg:grid-cols-2 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Lịch đã đặt</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockVisits.map((visit) => (
              <div key={visit.id} className="flex items-center justify-between border-b border-[var(--border)] py-3 last:border-0">
                <div>
                  <p className="font-medium text-navy">{visit.resident}</p>
                  <p className="text-sm text-muted-foreground">{visit.date} · {visit.time}</p>
                </div>
                <StatusBadge
                  status={statusMap[visit.status]}
                  label={ts(visit.status.toLowerCase() as 'pending' | 'approved' | 'completed')}
                />
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">{t('book_visit')}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="visit-date">Ngày</Label>
                <Input id="visit-date" type="date" required className="mt-1 text-base" />
              </div>
              <div>
                <Label htmlFor="visit-time">Giờ</Label>
                <Input id="visit-time" type="time" required className="mt-1 text-base" />
              </div>
              <Button type="submit" className="w-full bg-accent text-base hover:bg-accent/90">
                {t('book_visit')}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
