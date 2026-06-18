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
import { mockTrips } from '@/lib/mock-data/trips';

const statusMap: Record<string, Status> = {
  Pending: 'Pending',
  Approved: 'Approved',
  Completed: 'Completed',
};

export default function TransportTripsPage() {
  const ts = useTranslations('status');

  return (
    <>
      <PortalHeader title="Danh sách chuyến đi" />
      <div className="p-6 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-base">Giờ</TableHead>
                  <TableHead className="text-base">Cư dân</TableHead>
                  <TableHead className="text-base">Điểm đón</TableHead>
                  <TableHead className="text-base">Điểm đến</TableHead>
                  <TableHead className="text-base">Trạng thái</TableHead>
                  <TableHead className="text-base">Ghi chú vận động</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockTrips.map((trip) => (
                  <TableRow key={trip.id}>
                    <TableCell className="text-base font-medium">{trip.time}</TableCell>
                    <TableCell className="text-base">{trip.resident}</TableCell>
                    <TableCell className="text-base">{trip.pickup}</TableCell>
                    <TableCell className="text-base">{trip.destination}</TableCell>
                    <TableCell>
                      <StatusBadge
                        status={statusMap[trip.status]}
                        label={ts(trip.status.toLowerCase() as 'pending' | 'approved' | 'completed')}
                      />
                    </TableCell>
                    <TableCell className="text-base">{trip.mobilityNotes}</TableCell>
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
