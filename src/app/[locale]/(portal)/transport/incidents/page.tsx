'use client';

import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { mockIncidents } from '@/lib/mock-data/trips';
import { toast } from 'sonner';

const severityStyles: Record<string, string> = {
  Low: 'bg-gray-100 text-gray-700',
  Medium: 'bg-amber-100 text-amber-800',
  High: 'bg-red-100 text-red-800',
};

export default function TransportIncidentsPage() {
  const t = useTranslations('portal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t('request_sent'));
  };

  return (
    <>
      <PortalHeader title="Sự cố vận chuyển" />
      <div className="grid gap-6 p-6 lg:grid-cols-2 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Danh sách sự cố</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockIncidents.map((incident) => (
              <div
                key={incident.id}
                className="border-b border-[var(--border)] pb-4 last:border-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-medium text-navy">
                      Chuyến đi #{incident.tripId}
                    </p>
                    <p className="text-base text-muted-foreground">{incident.date}</p>
                    <p className="mt-2 text-base">{incident.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${severityStyles[incident.severity]}`}
                    >
                      {incident.severity}
                    </span>
                    <span
                      className={`text-base ${
                        incident.status === 'Resolved'
                          ? 'text-emerald-600'
                          : 'text-amber-600'
                      }`}
                    >
                      {incident.status === 'Resolved' ? 'Đã xử lý' : 'Đang mở'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Báo cáo sự cố mới</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="incident-trip">Mã chuyến đi</Label>
                <Input
                  id="incident-trip"
                  required
                  placeholder="VD: 1"
                  className="mt-1 text-base"
                />
              </div>
              <div>
                <Label htmlFor="incident-date">Ngày</Label>
                <Input id="incident-date" type="date" required className="mt-1 text-base" />
              </div>
              <div>
                <Label htmlFor="incident-severity">Mức độ</Label>
                <Input
                  id="incident-severity"
                  required
                  placeholder="Low, Medium hoặc High"
                  className="mt-1 text-base"
                />
              </div>
              <div>
                <Label htmlFor="incident-description">Mô tả sự cố</Label>
                <Textarea
                  id="incident-description"
                  rows={4}
                  required
                  placeholder="Mô tả chi tiết sự cố xảy ra"
                  className="mt-1 text-base"
                />
              </div>
              <Button type="submit" className="w-full bg-accent text-base hover:bg-accent/90">
                Gửi báo cáo
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
