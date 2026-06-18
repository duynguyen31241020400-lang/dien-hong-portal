import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Stethoscope, Shield, ArrowDown } from 'lucide-react';

export default function PortalOverviewPage() {
  const t = useTranslations('portal_page');

  const layers = [
    { key: 'layer_family' as const, icon: Users },
    { key: 'layer_partner' as const, icon: Stethoscope },
    { key: 'layer_admin' as const, icon: Shield },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <h1 className="text-4xl font-bold text-navy">{t('title')}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{t('subtitle')}</p>

      <div className="mt-12 flex flex-col items-center gap-4">
        {layers.map(({ key, icon: Icon }, i) => (
          <div key={key} className="flex w-full max-w-md flex-col items-center">
            <Card className="w-full border-[var(--border)] bg-surface">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="rounded-lg bg-accent/10 p-3">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-navy">{t(key)}</h3>
                  <p className="text-base text-muted-foreground">{t(`${key}_desc`)}</p>
                </div>
              </CardContent>
            </Card>
            {i < layers.length - 1 && <ArrowDown className="my-2 h-6 w-6 text-accent" />}
          </div>
        ))}
      </div>

      <Card className="mt-12 border-accent/30 bg-accent/5">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold text-navy">{t('privacy_title')}</h2>
          <p className="mt-2 text-base text-muted-foreground">{t('privacy_text')}</p>
        </CardContent>
      </Card>

      <div className="mt-10 text-center">
        <Link href="/register">
          <Button size="lg" className="bg-accent text-base hover:bg-accent/90">{t('cta')}</Button>
        </Link>
      </div>
    </div>
  );
}
