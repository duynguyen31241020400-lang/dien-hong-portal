import { useTranslations } from 'next-intl';
import { ContactForm } from '@/components/public/ContactForm';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';

export default function ContactPage() {
  const t = useTranslations('contact');

  const info = [
    { icon: Phone, label: t('phone'), value: '(028) 1234 5678' },
    { icon: Mail, label: t('email'), value: 'lienhe@dienhong.vn' },
    { icon: MapPin, label: t('address'), value: '123 Đường Chăm Sóc, Quận 1, TP.HCM' },
    { icon: Clock, label: t('hours'), value: t('hours_value') },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <h1 className="text-4xl font-bold text-navy">{t('title')}</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          {info.map(({ icon: Icon, label, value }) => (
            <Card key={label} className="border-[var(--border)] bg-surface">
              <CardContent className="flex items-start gap-4 p-5">
                <Icon className="mt-1 h-5 w-5 text-accent" />
                <div>
                  <p className="font-medium text-navy">{label}</p>
                  <p className="text-base text-muted-foreground">{value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="border-[var(--border)] bg-surface">
          <CardContent className="p-6">
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
