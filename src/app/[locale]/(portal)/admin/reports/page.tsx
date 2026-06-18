'use client';

import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockReportsData } from '@/lib/mock-data/admin-stats';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function AdminReportsPage() {
  const { requestsByMonth, responseTimes } = mockReportsData;

  return (
    <>
      <PortalHeader title="Báo cáo hệ thống" />
      <div className="grid gap-6 p-6 lg:grid-cols-2 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Yêu cầu theo tháng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={requestsByMonth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fontSize: 14 }} />
                  <YAxis tick={{ fontSize: 14 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#0d9488" name="Số yêu cầu" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Thời gian phản hồi trung bình (giờ)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={responseTimes} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" tick={{ fontSize: 14 }} />
                  <YAxis dataKey="category" type="category" tick={{ fontSize: 14 }} width={90} />
                  <Tooltip />
                  <Bar dataKey="hours" fill="#1e3a5f" name="Giờ" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
