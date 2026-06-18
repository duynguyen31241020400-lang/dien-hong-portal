import { useTranslations } from 'next-intl';
import { Card, CardContent } from '@/components/ui/card';
import { Building2 } from 'lucide-react';

export default function AboutPage() {
  const t = useTranslations('about');
  const principles = [
    { title: t('principle_1'), desc: t('principle_1_desc') },
    { title: t('principle_2'), desc: t('principle_2_desc') },
    { title: t('principle_3'), desc: t('principle_3_desc') },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <h1 className="text-4xl font-bold text-navy">{t('title')}</h1>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <Card className="border-[var(--border)] bg-surface">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-navy">{t('mission_title')}</h2>
            <p className="mt-4 text-base text-muted-foreground">{t('mission_text')}</p>
          </CardContent>
        </Card>
        <Card className="border-[var(--border)] bg-surface">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-navy">{t('vision_title')}</h2>
            <p className="mt-4 text-base text-muted-foreground">{t('vision_text')}</p>
          </CardContent>
        </Card>
      </div>
      <h2 className="mt-16 text-2xl font-bold text-navy">{t('philosophy_title')}</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {principles.map((p) => (
          <Card key={p.title} className="border-[var(--border)] bg-surface">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-navy">{p.title}</h3>
              <p className="mt-2 text-base text-muted-foreground">{p.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-navy">{t('facility_title')}</h2>
        <div className="mt-6 flex h-64 items-center justify-center rounded-xl bg-accent/10">
          <Building2 className="h-16 w-16 text-accent/40" />
        </div>
        <p className="mt-4 text-base text-muted-foreground">{t('facility_text')}</p>
      </div>
    </div>
  );
}
