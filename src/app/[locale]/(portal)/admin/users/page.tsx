'use client';

import { useState } from 'react';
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
import { mockAdminUsers, type AdminUser } from '@/lib/mock-data/admin-stats';
import { Lock, Unlock } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>(mockAdminUsers);

  const toggleLock = (id: string) => {
    setUsers((prev) =>
      prev.map((user) => {
        if (user.id !== id) return user;
        const newStatus = user.status === 'Active' ? 'Locked' : 'Active';
        toast.success(
          newStatus === 'Locked'
            ? `Đã khóa tài khoản ${user.name}`
            : `Đã mở khóa tài khoản ${user.name}`
        );
        return { ...user, status: newStatus };
      })
    );
  };

  return (
    <>
      <PortalHeader title="Quản lý người dùng" />
      <div className="p-6 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-base">Họ tên</TableHead>
                  <TableHead className="text-base">Email</TableHead>
                  <TableHead className="text-base">Vai trò</TableHead>
                  <TableHead className="text-base">Trạng thái</TableHead>
                  <TableHead className="text-base">Hoạt động gần nhất</TableHead>
                  <TableHead className="text-base">Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="text-base font-medium">{user.name}</TableCell>
                    <TableCell className="text-base">{user.email}</TableCell>
                    <TableCell className="text-base">{user.role}</TableCell>
                    <TableCell className="text-base">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
                          user.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {user.status === 'Active' ? 'Hoạt động' : 'Đã khóa'}
                      </span>
                    </TableCell>
                    <TableCell className="text-base">{user.lastActive}</TableCell>
                    <TableCell>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-base"
                        onClick={() => toggleLock(user.id)}
                      >
                        {user.status === 'Active' ? (
                          <>
                            <Lock className="mr-2 h-4 w-4" />
                            Khóa
                          </>
                        ) : (
                          <>
                            <Unlock className="mr-2 h-4 w-4" />
                            Mở khóa
                          </>
                        )}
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
