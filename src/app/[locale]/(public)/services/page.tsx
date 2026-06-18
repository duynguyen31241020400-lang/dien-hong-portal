import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Activity, Users, Stethoscope, Truck } from 'lucide-react';

const services = [
  { key: 'service_1' as const, icon: Heart },
  { key: 'service_2' as const, icon: Activity },
  { key: 'service_3' as const, icon: Users },
  { key: 'service_4' as const, icon: Stethoscope },
  { key: 'service_5' as const, icon: Truck },
];

export default function ServicesPage() {
  const t = useTranslations('services');

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <h1 className="text-4xl font-bold text-navy">{t('title')}</h1>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map(({ key, icon: Icon }) => (
          <Card key={key} className="border-[var(--border)] bg-surface">
            <CardContent className="p-6">
              <div className="mb-4 w-fit rounded-lg bg-accent/10 p-3">
                <Icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-navy">{t(key)}</h3>
              <p className="mt-2 text-base text-muted-foreground">{t(`${key}_desc`)}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-12 text-center">
        <Link href="/contact">
          <Button size="lg" className="bg-accent text-base hover:bg-accent/90">{t('cta')}</Button>
        </Link>
      </div>
    </div>
  );
}
