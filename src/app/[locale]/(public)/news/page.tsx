import { useTranslations } from 'next-intl';
import { mockNews } from '@/lib/mock-data/announcements';
import { Card, CardContent } from '@/components/ui/card';
import { Newspaper } from 'lucide-react';

export default function NewsPage() {
  const t = useTranslations('news');

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <h1 className="text-4xl font-bold text-navy">{t('title')}</h1>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockNews.map((item) => (
          <Card key={item.id} className="border-[var(--border)] bg-surface overflow-hidden">
            <div className="flex h-44 items-center justify-center bg-accent/10">
              <Newspaper className="h-12 w-12 text-accent/50" />
            </div>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{item.date}</p>
              <h3 className="mt-1 text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-base text-muted-foreground">{item.excerpt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
