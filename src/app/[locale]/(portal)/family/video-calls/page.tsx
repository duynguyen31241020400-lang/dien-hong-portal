'use client';

import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockVideoCalls } from '@/lib/mock-data/schedules';
import { StatusBadge } from '@/components/portal/StatusBadge';
import type { Status } from '@/components/portal/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function VideoCallsPage() {
  const t = useTranslations('portal');
  const ts = useTranslations('status');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t('request_sent'));
  };

  return (
    <>
      <PortalHeader title="Gọi video" />
      <div className="grid gap-6 p-6 lg:grid-cols-2 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Lịch gọi video</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockVideoCalls.map((call) => (
              <div key={call.id} className="flex items-center justify-between border-b border-[var(--border)] py-3 last:border-0">
                <div>
                  <p className="font-medium text-navy">{call.resident}</p>
                  <p className="text-sm text-muted-foreground">{call.date} · {call.time}</p>
                </div>
                <StatusBadge
                  status={call.status as Status}
                  label={ts(call.status.toLowerCase() as 'pending' | 'approved')}
                />
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Đặt lịch gọi video</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="call-date">Ngày</Label>
                <Input id="call-date" type="date" required className="mt-1 text-base" />
              </div>
              <div>
                <Label htmlFor="call-time">Giờ</Label>
                <Input id="call-time" type="time" required className="mt-1 text-base" />
              </div>
              <Button type="submit" className="w-full bg-accent text-base hover:bg-accent/90">
                Đặt lịch
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
