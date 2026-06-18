'use client';

import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockMessages } from '@/lib/mock-data/documents';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export default function MessagesPage() {
  const t = useTranslations('portal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t('request_sent'));
  };

  return (
    <>
      <PortalHeader title="Tin nhắn" />
      <div className="grid gap-6 p-6 lg:grid-cols-2 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Hộp thư đến</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockMessages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-lg border border-[var(--border)] p-4 ${!msg.read ? 'bg-accent/5' : ''}`}
              >
                <div className="flex justify-between">
                  <p className="font-medium text-navy">{msg.from}</p>
                  <span className="text-sm text-muted-foreground">{msg.date}</span>
                </div>
                <p className="mt-1 text-base font-medium text-navy">{msg.subject}</p>
                <p className="text-sm text-muted-foreground">{msg.preview}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">{t('send_message')}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="to">Gửi đến</Label>
                <Input id="to" defaultValue="Điều dưỡng Linh" className="mt-1 text-base" />
              </div>
              <div>
                <Label htmlFor="subject">Tiêu đề</Label>
                <Input id="subject" required className="mt-1 text-base" />
              </div>
              <div>
                <Label htmlFor="body">Nội dung</Label>
                <Textarea id="body" required rows={5} className="mt-1 text-base" />
              </div>
              <Button type="submit" className="w-full bg-accent text-base hover:bg-accent/90">
                {t('send_message')}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
