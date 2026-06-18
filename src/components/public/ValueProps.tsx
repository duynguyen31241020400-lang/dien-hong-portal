import { useTranslations } from 'next-intl';
import { Link2, Eye, Shield, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const icons = [Link2, Eye, Shield, Zap];
const keys = ['value_connect', 'value_transparent', 'value_secure', 'value_fast'] as const;

export function ValueProps() {
  const t = useTranslations('home');

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {keys.map((key, i) => {
          const Icon = icons[i];
          return (
            <Card key={key} className="border-[var(--border)] bg-surface">
              <CardContent className="p-6">
                <div className="mb-4 rounded-lg bg-accent/10 p-3 w-fit">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-navy">{t(key)}</h3>
                <p className="mt-2 text-base text-muted-foreground">{t(`${key}_desc`)}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
