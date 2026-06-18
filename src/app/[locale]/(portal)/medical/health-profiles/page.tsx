'use client';

import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getResidentById } from '@/lib/mock-data/residents';
import { mockDocuments } from '@/lib/mock-data/documents';

const healthProfile = {
  conditions: ['Tăng huyết áp', 'Viêm khớp nhẹ'],
  vitals: {
    bloodPressure: '130/82 mmHg',
    heartRate: '72 bpm',
    temperature: '36.5 C',
    weight: '52 kg',
  },
  currentNotes:
    'Tình trạng ổn định. Ăn uống tốt, ngủ đủ giờ. Tiếp tục theo dõi huyết áp buổi sáng và tối.',
  medications: [
    { name: 'Amlodipine 5mg', schedule: 'Sáng', note: 'Sau bữa ăn' },
    { name: 'Calcium + D3', schedule: 'Trưa', note: 'Cùng bữa trưa' },
    { name: 'Paracetamol 500mg', schedule: 'Khi cần', note: 'Đau khớp nhẹ' },
  ],
  events: [
    { date: '2025-05-20', event: 'Đo huyết áp buổi sáng', detail: '130/82, trong giới hạn' },
    { date: '2025-05-18', event: 'Khám định kỳ', detail: 'Bs. Trần khám, ổn định' },
    { date: '2025-05-15', event: 'Cập nhật đơn thuốc', detail: 'Giữ nguyên liều dùng hiện tại' },
    { date: '2025-05-10', event: 'Xét nghiệm máu', detail: 'Chỉ số gan thận bình thường' },
  ],
};

export default function HealthProfilesPage() {
  const resident = getResidentById('1');
  const documents = mockDocuments.filter((d) => d.residentId === '1');

  if (!resident) {
    return (
      <>
        <PortalHeader title="Hồ sơ sức khỏe" />
        <div className="p-6 text-base lg:p-8">Không tìm thấy hồ sơ cư dân.</div>
      </>
    );
  }

  return (
    <>
      <PortalHeader
        title="Hồ sơ sức khỏe"
        subtitle={`${resident.name} · ${resident.room}`}
      />
      <div className="p-6 lg:p-8">
        <Tabs defaultValue="overview">
          <TabsList className="mb-4 h-auto flex-wrap">
            <TabsTrigger value="overview" className="text-base">
              Tổng quan
            </TabsTrigger>
            <TabsTrigger value="current" className="text-base">
              Tình trạng hiện tại
            </TabsTrigger>
            <TabsTrigger value="medications" className="text-base">
              Thuốc
            </TabsTrigger>
            <TabsTrigger value="history" className="text-base">
              Lịch sử sự kiện
            </TabsTrigger>
            <TabsTrigger value="documents" className="text-base">
              Tài liệu
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <Card className="border-[var(--border)] bg-surface">
              <CardHeader>
                <CardTitle className="text-lg text-navy">Thông tin tổng quan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-base">
                <p>
                  <span className="font-medium text-navy">Họ tên:</span> {resident.name}
                </p>
                <p>
                  <span className="font-medium text-navy">Tuổi:</span> {resident.age}
                </p>
                <p>
                  <span className="font-medium text-navy">Phòng:</span> {resident.room}
                </p>
                <p>
                  <span className="font-medium text-navy">Cấp hỗ trợ:</span> {resident.supportLevel}
                </p>
                <p>
                  <span className="font-medium text-navy">Dị ứng:</span>{' '}
                  {resident.allergies.length > 0 ? resident.allergies.join(', ') : 'Không'}
                </p>
                <p>
                  <span className="font-medium text-navy">Bệnh lý:</span>{' '}
                  {healthProfile.conditions.join(', ')}
                </p>
                <p>
                  <span className="font-medium text-navy">Liên hệ chính:</span>{' '}
                  {resident.primaryContact}
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="current">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card className="border-[var(--border)] bg-surface">
                <CardHeader>
                  <CardTitle className="text-lg text-navy">Chỉ số gần đây</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-base">
                  <p>Huyết áp: {healthProfile.vitals.bloodPressure}</p>
                  <p>Nhịp tim: {healthProfile.vitals.heartRate}</p>
                  <p>Nhiệt độ: {healthProfile.vitals.temperature}</p>
                  <p>Cân nặng: {healthProfile.vitals.weight}</p>
                </CardContent>
              </Card>
              <Card className="border-[var(--border)] bg-surface">
                <CardHeader>
                  <CardTitle className="text-lg text-navy">Ghi chú điều dưỡng</CardTitle>
                </CardHeader>
                <CardContent className="text-base text-muted-foreground">
                  {healthProfile.currentNotes}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="medications">
            <Card className="border-[var(--border)] bg-surface">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-base">Tên thuốc</TableHead>
                      <TableHead className="text-base">Lịch uống</TableHead>
                      <TableHead className="text-base">Ghi chú</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {healthProfile.medications.map((med) => (
                      <TableRow key={med.name}>
                        <TableCell className="text-base">{med.name}</TableCell>
                        <TableCell className="text-base">{med.schedule}</TableCell>
                        <TableCell className="text-base">{med.note}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card className="border-[var(--border)] bg-surface">
              <CardContent className="space-y-4 pt-6">
                {healthProfile.events.map((item) => (
                  <div
                    key={`${item.date}-${item.event}`}
                    className="border-b border-[var(--border)] pb-4 last:border-0"
                  >
                    <p className="text-base font-medium text-navy">{item.event}</p>
                    <p className="text-base text-muted-foreground">{item.date}</p>
                    <p className="mt-1 text-base">{item.detail}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents">
            <Card className="border-[var(--border)] bg-surface">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-base">Tên tài liệu</TableHead>
                      <TableHead className="text-base">Loại</TableHead>
                      <TableHead className="text-base">Ngày</TableHead>
                      <TableHead className="text-base">Kích thước</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {documents.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell className="text-base">{doc.name}</TableCell>
                        <TableCell className="text-base">{doc.type}</TableCell>
                        <TableCell className="text-base">{doc.date}</TableCell>
                        <TableCell className="text-base">{doc.size}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
