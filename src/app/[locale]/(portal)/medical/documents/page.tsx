'use client';

import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockDocuments } from '@/lib/mock-data/documents';
import { Upload } from 'lucide-react';
import { toast } from 'sonner';

export default function MedicalDocumentsPage() {
  const t = useTranslations('portal');

  const handleUpload = () => {
    toast.success(t('upload'));
  };

  return (
    <>
      <PortalHeader title="Tài liệu y tế" />
      <div className="p-6 lg:p-8">
        <div className="mb-4">
          <Button onClick={handleUpload} className="bg-accent text-base hover:bg-accent/90">
            <Upload className="mr-2 h-4 w-4" />
            {t('upload')}
          </Button>
        </div>
        <Card className="border-[var(--border)] bg-surface">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-base">Tên tài liệu</TableHead>
                  <TableHead className="text-base">Loại</TableHead>
                  <TableHead className="text-base">Ngày</TableHead>
                  <TableHead className="text-base">Kích thước</TableHead>
                  <TableHead className="text-base">Cư dân</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockDocuments.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="text-base">{doc.name}</TableCell>
                    <TableCell className="text-base">{doc.type}</TableCell>
                    <TableCell className="text-base">{doc.date}</TableCell>
                    <TableCell className="text-base">{doc.size}</TableCell>
                    <TableCell className="text-base">{doc.residentId ?? 'Chung'}</TableCell>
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
