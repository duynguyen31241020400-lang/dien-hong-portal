import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent } from '@/components/ui/card';
import { mockDocuments } from '@/lib/mock-data/documents';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Download } from 'lucide-react';

export default function FamilyDocumentsPage() {
  const t = useTranslations('portal');
  const docs = mockDocuments.filter((d) => d.residentId === '1');

  return (
    <>
      <PortalHeader title="Tài liệu" />
      <div className="p-6 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-base">Tên tài liệu</TableHead>
                  <TableHead className="text-base">Loại</TableHead>
                  <TableHead className="text-base">Ngày</TableHead>
                  <TableHead className="text-base">Kích thước</TableHead>
                  <TableHead className="text-base"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {docs.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="text-base">{doc.name}</TableCell>
                    <TableCell>{doc.type}</TableCell>
                    <TableCell>{doc.date}</TableCell>
                    <TableCell>{doc.size}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" className="text-base">
                        <Download className="mr-2 h-4 w-4" />
                        {t('download')}
                      </Button>
                    </TableCell>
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
