'use client';

import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { StatCard } from '@/components/portal/StatCard';
import { ScheduleItem } from '@/components/portal/ScheduleItem';
import { ResidentCard } from '@/components/portal/ResidentCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockResidents } from '@/lib/mock-data/residents';
import { mockMedicalAppointments } from '@/lib/mock-data/schedules';
import { Users, Calendar, Bell, FileText, MessageSquare, Upload } from 'lucide-react';

export default function MedicalDashboard() {
  const t = useTranslations('portal');
  const ts = useTranslations('status');

  return (
    <>
      <PortalHeader
        title={`${t('welcome')}, Bs. Trần Minh`}
        subtitle="Đối tác y tế"
      />
      <div className="p-6 lg:p-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Cư dân" value={6} icon={Users} />
          <StatCard title="Lịch hẹn" value={4} icon={Calendar} />
          <StatCard title="Cập nhật mới" value={2} icon={Bell} />
          <StatCard title="Tài liệu chờ" value={0} icon={FileText} />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Card className="border-[var(--border)] bg-surface lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg text-navy">Lịch hẹn hôm nay</CardTitle>
            </CardHeader>
            <CardContent>
              {mockMedicalAppointments.map((apt) => (
                <ScheduleItem
                  key={apt.id}
                  time={apt.time}
                  title={apt.resident}
                  subtitle={`${apt.room} · ${apt.type}`}
                  status={apt.status}
                  statusLabel={ts(apt.status.toLowerCase() as 'pending' | 'approved')}
                />
              ))}
            </CardContent>
          </Card>
          <div className="space-y-6">
            <ResidentCard resident={mockResidents[3]} statusLabel={ts('critical')} />
            <Card className="border-[var(--border)] bg-surface">
              <CardHeader>
                <CardTitle className="text-lg text-navy">Kế hoạch chăm sóc</CardTitle>
              </CardHeader>
              <CardContent className="text-base text-muted-foreground">
                <p>Theo dõi huyết áp 2 lần/ngày</p>
                <p className="mt-2">Thuốc tim mạch: sáng và tối</p>
                <p className="mt-2">Hạn chế muối và chất béo</p>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card className="border-[var(--border)] bg-surface">
            <CardHeader>
              <CardTitle className="text-lg text-navy">Cập nhật gần đây</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-base">
              <p>Phạm Văn Sơn: Huyết áp cao lúc 07:00</p>
              <p>Nguyễn Thị Lan: Khám định kỳ hoàn tất</p>
              <p>Trần Văn Hậu: Cần khám mắt</p>
            </CardContent>
          </Card>
          <Card className="border-[var(--border)] bg-surface">
            <CardHeader>
              <CardTitle className="text-lg text-navy">Hành động nhanh</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button variant="outline" className="text-base">
                <MessageSquare className="mr-2 h-4 w-4" />
                {t('send_message')}
              </Button>
              <Button variant="outline" className="text-base">
                <Upload className="mr-2 h-4 w-4" />
                {t('upload')}
              </Button>
              <Button className="bg-accent text-base hover:bg-accent/90">
                Yêu cầu dịch vụ
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
