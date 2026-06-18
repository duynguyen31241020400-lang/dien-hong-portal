'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

export default function RegisterPage() {
  const t = useTranslations('register');
  const [role, setRole] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t('success'));
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <Card className="w-full max-w-lg border-[var(--border)] bg-surface">
        <CardHeader>
          <CardTitle className="text-2xl text-navy">{t('title')}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">{t('name')}</Label>
              <Input id="name" required className="mt-1 text-base" />
            </div>
            <div>
              <Label htmlFor="email">{t('email')}</Label>
              <Input id="email" type="email" required className="mt-1 text-base" />
            </div>
            <div>
              <Label htmlFor="phone">{t('phone')}</Label>
              <Input id="phone" type="tel" className="mt-1 text-base" />
            </div>
            <div>
              <Label htmlFor="organization">{t('organization')}</Label>
              <Input id="organization" className="mt-1 text-base" />
            </div>
            <div>
              <Label>{t('role')}</Label>
              <Select value={role} onValueChange={(v) => setRole(v ?? '')} required>
                <SelectTrigger className="mt-1 text-base">
                  <SelectValue placeholder={t('role')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="family">Gia đình</SelectItem>
                  <SelectItem value="medical">Đối tác y tế</SelectItem>
                  <SelectItem value="rehab">Phục hồi</SelectItem>
                  <SelectItem value="community">Cộng đồng</SelectItem>
                  <SelectItem value="transport">Vận chuyển</SelectItem>
                  <SelectItem value="admin">Quản trị</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {role === 'family' && (
              <div>
                <Label htmlFor="relationship">{t('relationship')}</Label>
                <Input id="relationship" className="mt-1 text-base" />
              </div>
            )}
            <Button type="submit" className="w-full bg-accent text-base hover:bg-accent/90">
              {t('submit')}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
