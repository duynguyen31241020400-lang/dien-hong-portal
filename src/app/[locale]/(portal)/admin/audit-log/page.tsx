import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockAuditLog } from '@/lib/mock-data/admin-stats';

export default function AdminAuditLogPage() {
  return (
    <>
      <PortalHeader title="Nhật ký hệ thống" />
      <div className="p-6 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-base">Thời gian</TableHead>
                  <TableHead className="text-base">Người dùng</TableHead>
                  <TableHead className="text-base">Hành động</TableHead>
                  <TableHead className="text-base">Tài nguyên</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockAuditLog.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell className="text-base">{entry.timestamp}</TableCell>
                    <TableCell className="text-base font-medium">{entry.user}</TableCell>
                    <TableCell className="text-base">{entry.action}</TableCell>
                    <TableCell className="text-base">{entry.resource}</TableCell>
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
