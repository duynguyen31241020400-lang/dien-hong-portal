'use client';

import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function LoginPage() {
  const t = useTranslations('login');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/family');
  };

  const handleForgot = () => {
    toast.info('Tính năng đang phát triển trong bản demo.');
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <Card className="w-full max-w-md border-[var(--border)] bg-surface">
        <CardHeader>
          <CardTitle className="text-2xl text-navy">{t('title')}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">{t('email')}</Label>
              <Input id="email" type="email" defaultValue="demo@dienhong.vn" className="mt-1 text-base" />
            </div>
            <div>
              <Label htmlFor="password">{t('password')}</Label>
              <Input id="password" type="password" defaultValue="demo123" className="mt-1 text-base" />
            </div>
            <button type="button" onClick={handleForgot} className="text-sm text-accent hover:underline">
              {t('forgot')}
            </button>
            <Button type="submit" className="w-full bg-accent text-base hover:bg-accent/90">
              {t('submit')}
            </Button>
          </form>
          <p className="mt-4 text-center text-base">
            <Link href="/register" className="text-accent hover:underline">{t('request_access')}</Link>
          </p>
          <p className="mt-6 text-center text-sm text-muted-foreground">{t('disclaimer')}</p>
        </CardContent>
      </Card>
    </div>
  );
}
