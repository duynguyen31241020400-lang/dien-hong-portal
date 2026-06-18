import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { StatusBadge } from '@/components/portal/StatusBadge';
import type { Status } from '@/components/portal/StatusBadge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockResidents } from '@/lib/mock-data/residents';

const statusMap: Record<string, Status> = {
  Stable: 'Stable',
  Monitoring: 'Monitoring',
  Critical: 'Critical',
};

export default function MedicalResidentsPage() {
  const ts = useTranslations('status');

  return (
    <>
      <PortalHeader title="Danh sách cư dân" subtitle="Đối tác y tế" />
      <div className="p-6 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-base">Họ tên</TableHead>
                  <TableHead className="text-base">Tuổi</TableHead>
                  <TableHead className="text-base">Phòng</TableHead>
                  <TableHead className="text-base">Tình trạng</TableHead>
                  <TableHead className="text-base">Cấp hỗ trợ</TableHead>
                  <TableHead className="text-base">Dị ứng</TableHead>
                  <TableHead className="text-base">Liên hệ chính</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockResidents.map((resident) => (
                  <TableRow key={resident.id}>
                    <TableCell className="text-base font-medium">{resident.name}</TableCell>
                    <TableCell className="text-base">{resident.age}</TableCell>
                    <TableCell className="text-base">{resident.room}</TableCell>
                    <TableCell>
                      <StatusBadge
                        status={statusMap[resident.status]}
                        label={ts(resident.status.toLowerCase() as 'stable' | 'monitoring' | 'critical')}
                      />
                    </TableCell>
                    <TableCell className="text-base">{resident.supportLevel}</TableCell>
                    <TableCell className="text-base">
                      {resident.allergies.length > 0 ? resident.allergies.join(', ') : 'Không'}
                    </TableCell>
                    <TableCell className="text-base">{resident.primaryContact}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
