'use client';

import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { StatCard } from '@/components/portal/StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockAdminStats } from '@/lib/mock-data/admin-stats';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { Users, UserCheck, Target, ClipboardCheck, AlertTriangle } from 'lucide-react';

const CHART_COLORS = ['#0d9488', '#1e3a5f', '#f59e0b'];

const alertStyles: Record<string, string> = {
  High: 'border-red-200 bg-red-50',
  Medium: 'border-amber-200 bg-amber-50',
  Low: 'border-gray-200 bg-gray-50',
};

export default function AdminDashboardPage() {
  const t = useTranslations('portal');
  const stats = mockAdminStats;

  const donutData = stats.contentApproval.breakdown.map((item) => ({
    name: item.label,
    value: item.value,
  }));

  return (
    <>
      <PortalHeader
        title={`${t('welcome')}, Lê Thị Admin`}
        subtitle="12/05/2025 - 18/05/2025 · Cập nhật lần cuối: 08:30 SA"
      />
      <div className="p-6 lg:p-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Cư dân đang hoạt động"
            value={stats.activeResidents}
            icon={Users}
            trend={stats.trends.residents}
          />
          <StatCard
            title="Người dùng đang hoạt động"
            value={stats.activeUsers}
            icon={UserCheck}
            trend={stats.trends.users}
          />
          <StatCard
            title="Độ chính xác thông tin"
            value={stats.infoAccuracy}
            icon={Target}
            trend={stats.trends.accuracy}
            suffix="%"
          />
          <StatCard
            title="Yêu cầu đã xử lý"
            value={stats.requestsHandled}
            icon={ClipboardCheck}
            trend={stats.trends.requests}
          />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Card className="border-[var(--border)] bg-surface lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg text-navy">Hoạt động nền tảng</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats.platformActivity}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" tick={{ fontSize: 14 }} />
                    <YAxis tick={{ fontSize: 14 }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="logins"
                      stroke="#0d9488"
                      strokeWidth={2}
                      name="Đăng nhập"
                    />
                    <Line
                      type="monotone"
                      dataKey="requests"
                      stroke="#1e3a5f"
                      strokeWidth={2}
                      name="Yêu cầu"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[var(--border)] bg-surface">
            <CardHeader>
              <CardTitle className="text-lg text-navy">Phê duyệt nội dung</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={donutData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {donutData.map((_, index) => (
                        <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-2 text-center text-base text-muted-foreground">
                Tổng: {stats.contentApproval.total} mục chờ duyệt
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card className="border-[var(--border)] bg-surface">
            <CardHeader>
              <CardTitle className="text-lg text-navy">Cảnh báo hệ thống</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {stats.alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`flex items-start gap-3 rounded-lg border p-3 ${alertStyles[alert.level]}`}
                >
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
                  <div className="flex-1">
                    <p className="text-base font-medium text-navy">{alert.message}</p>
                    <p className="text-base text-muted-foreground">{alert.time}</p>
                  </div>
                  <span className="text-base font-medium text-navy">{alert.level}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-[var(--border)] bg-surface">
            <CardHeader>
              <CardTitle className="text-lg text-navy">Đối tác hoạt động nhiều nhất</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {stats.topPartners.map((partner, index) => (
                <div
                  key={partner.name}
                  className="flex items-center justify-between border-b border-[var(--border)] py-3 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-base font-medium text-accent">
                      {index + 1}
                    </span>
                    <span className="text-base text-navy">{partner.name}</span>
                  </div>
                  <span className="text-base font-medium text-navy">{partner.count} hoạt động</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
