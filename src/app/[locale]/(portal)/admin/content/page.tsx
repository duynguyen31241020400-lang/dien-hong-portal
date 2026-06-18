'use client';

import { useState } from 'react';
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
import {
  mockContentApproval,
  type ContentApprovalItem,
} from '@/lib/mock-data/admin-stats';

export default function AdminContentPage() {
  const t = useTranslations('portal');
  const [items, setItems] = useState<ContentApprovalItem[]>(mockContentApproval);

  const updateStatus = (id: string, status: 'Approved' | 'Rejected') => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const statusLabel = (status: ContentApprovalItem['status']) => {
    if (status === 'Approved') return 'Đã phê duyệt';
    if (status === 'Rejected') return 'Đã từ chối';
    return 'Chờ duyệt';
  };

  const statusClass = (status: ContentApprovalItem['status']) => {
    if (status === 'Approved') return 'bg-emerald-100 text-emerald-800';
    if (status === 'Rejected') return 'bg-red-100 text-red-800';
    return 'bg-amber-100 text-amber-800';
  };

  return (
    <>
      <PortalHeader title="Phê duyệt nội dung" />
      <div className="p-6 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-base">Loại</TableHead>
                  <TableHead className="text-base">Tiêu đề</TableHead>
                  <TableHead className="text-base">Người gửi</TableHead>
                  <TableHead className="text-base">Ngày</TableHead>
                  <TableHead className="text-base">Trạng thái</TableHead>
                  <TableHead className="text-base">Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="text-base">{item.type}</TableCell>
                    <TableCell className="text-base font-medium">{item.title}</TableCell>
                    <TableCell className="text-base">{item.submittedBy}</TableCell>
                    <TableCell className="text-base">{item.date}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${statusClass(item.status)}`}
                      >
                        {statusLabel(item.status)}
                      </span>
                    </TableCell>
                    <TableCell>
                      {item.status === 'Pending' ? (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="bg-accent text-base hover:bg-accent/90"
                            onClick={() => updateStatus(item.id, 'Approved')}
                          >
                            {t('approve')}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-base"
                            onClick={() => updateStatus(item.id, 'Rejected')}
                          >
                            {t('reject')}
                          </Button>
                        </div>
                      ) : (
                        <span className="text-base text-muted-foreground">Đã xử lý</span>
                      )}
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
