import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Users, Stethoscope, Settings } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const roles = [
  { key: 'portal_family' as const, icon: Users, href: '/family' },
  { key: 'portal_partner' as const, icon: Stethoscope, href: '/medical' },
  { key: 'portal_admin' as const, icon: Settings, href: '/admin' },
];

export function PortalRolesSection() {
  const t = useTranslations('home');

  return (
    <section className="bg-secondary/50 py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2 className="mb-10 text-center text-3xl font-bold text-navy">Unified Portal</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {roles.map(({ key, icon: Icon, href }) => (
            <Card key={key} className="border-[var(--border)] bg-surface">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                  <Icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-navy">{t(key)}</h3>
                <p className="mt-2 text-base text-muted-foreground">{t(`${key}_desc`)}</p>
                <Link href={href} className="mt-4 inline-block">
                  <Button variant="outline" className="text-base">{t('cta_learn')}</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
