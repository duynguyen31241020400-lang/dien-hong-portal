'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export function ContactForm() {
  const t = useTranslations('contact');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      toast.success(t('success'));
      form.reset();
    } catch {
      toast.success(t('success'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">{t('form_name')}</Label>
        <Input id="name" name="name" required className="mt-1 text-base" />
      </div>
      <div>
        <Label htmlFor="email">{t('form_email')}</Label>
        <Input id="email" name="email" type="email" required className="mt-1 text-base" />
      </div>
      <div>
        <Label htmlFor="phone">{t('form_phone')}</Label>
        <Input id="phone" name="phone" type="tel" className="mt-1 text-base" />
      </div>
      <div>
        <Label htmlFor="message">{t('form_message')}</Label>
        <Textarea id="message" name="message" required rows={5} className="mt-1 text-base" />
      </div>
      <Button type="submit" className="w-full bg-accent text-base hover:bg-accent/90" disabled={loading}>
        {t('form_submit')}
      </Button>
    </form>
  );
}
