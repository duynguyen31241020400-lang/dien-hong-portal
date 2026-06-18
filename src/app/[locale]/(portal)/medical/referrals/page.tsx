'use client';

import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { StatusBadge } from '@/components/portal/StatusBadge';
import type { Status } from '@/components/portal/StatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { mockReferrals } from '@/lib/mock-data/admin-stats';

const statusMap: Record<string, Status> = {
  Pending: 'Pending',
  Approved: 'Approved',
  Completed: 'Completed',
};

export default function MedicalReferralsPage() {
  const t = useTranslations('portal');
  const ts = useTranslations('status');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t('request_sent'));
  };

  return (
    <>
      <PortalHeader title="Chuyển gửi dịch vụ" />
      <div className="grid gap-6 p-6 lg:grid-cols-2 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Tạo yêu cầu chuyển gửi</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="referral-resident">Cư dân</Label>
                <Input
                  id="referral-resident"
                  required
                  placeholder="Tên cư dân"
                  className="mt-1 text-base"
                />
              </div>
              <div>
                <Label htmlFor="referral-service">Dịch vụ</Label>
                <Input
                  id="referral-service"
                  required
                  placeholder="Tên dịch vụ cần chuyển gửi"
                  className="mt-1 text-base"
                />
              </div>
              <div>
                <Label htmlFor="referral-date">Ngày đề nghị</Label>
                <Input id="referral-date" type="date" required className="mt-1 text-base" />
              </div>
              <div>
                <Label htmlFor="referral-notes">Ghi chú</Label>
                <Textarea
                  id="referral-notes"
                  rows={3}
                  placeholder="Mô tả tình trạng và lý do chuyển gửi"
                  className="mt-1 text-base"
                />
              </div>
              <Button type="submit" className="w-full bg-accent text-base hover:bg-accent/90">
                Gửi yêu cầu
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Danh sách chuyển gửi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockReferrals.map((referral) => (
              <div
                key={referral.id}
                className="border-b border-[var(--border)] pb-4 last:border-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-medium text-navy">{referral.resident}</p>
                    <p className="text-base text-muted-foreground">{referral.service}</p>
                    <p className="mt-1 text-base">{referral.notes}</p>
                    <p className="mt-1 text-base text-muted-foreground">{referral.date}</p>
                  </div>
                  <StatusBadge
                    status={statusMap[referral.status]}
                    label={ts(referral.status.toLowerCase() as 'pending' | 'approved' | 'completed')}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
