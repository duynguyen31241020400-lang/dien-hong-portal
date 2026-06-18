'use client';

import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { mockFeedback } from '@/lib/mock-data/activities';
import { Star } from 'lucide-react';
import { toast } from 'sonner';

export default function CommunityFeedbackPage() {
  const t = useTranslations('portal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t('request_sent'));
  };

  return (
    <>
      <PortalHeader title="Phản hồi hoạt động" />
      <div className="grid gap-6 p-6 lg:grid-cols-2 lg:p-8">
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Phản hồi gần đây</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockFeedback.map((item) => (
              <div
                key={item.id}
                className="border-b border-[var(--border)] pb-4 last:border-0"
              >
                <div className="flex items-center justify-between">
                  <p className="text-base font-medium text-navy">{item.resident}</p>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < item.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-base">{item.comment}</p>
                <p className="mt-1 text-base text-muted-foreground">{item.date}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Ghi nhận phản hồi mới</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="feedback-resident">Cư dân</Label>
                <Input
                  id="feedback-resident"
                  required
                  placeholder="Tên cư dân"
                  className="mt-1 text-base"
                />
              </div>
              <div>
                <Label htmlFor="feedback-rating">Đánh giá (1-5)</Label>
                <Input
                  id="feedback-rating"
                  type="number"
                  min={1}
                  max={5}
                  required
                  className="mt-1 text-base"
                />
              </div>
              <div>
                <Label htmlFor="feedback-comment">Nội dung</Label>
                <Textarea
                  id="feedback-comment"
                  rows={4}
                  required
                  placeholder="Ghi nhận phản hồi về hoạt động"
                  className="mt-1 text-base"
                />
              </div>
              <Button type="submit" className="w-full bg-accent text-base hover:bg-accent/90">
                Gửi phản hồi
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
