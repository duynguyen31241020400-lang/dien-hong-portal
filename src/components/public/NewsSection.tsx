import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { mockNews } from '@/lib/mock-data/announcements';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Newspaper } from 'lucide-react';

interface NewsSectionProps {
  limit?: number;
}

export function NewsSection({ limit = 3 }: NewsSectionProps) {
  const t = useTranslations('home');
  const news = mockNews.slice(0, limit);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <h2 className="mb-8 text-3xl font-bold text-navy">{t('news_title')}</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {news.map((item) => (
          <Card key={item.id} className="border-[var(--border)] bg-surface overflow-hidden">
            <div className="flex h-40 items-center justify-center bg-accent/10">
              <Newspaper className="h-12 w-12 text-accent/50" />
            </div>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{item.date}</p>
              <h3 className="mt-1 text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-base text-muted-foreground line-clamp-2">{item.excerpt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link href="/news">
          <Button variant="outline" className="text-base">{t('news_read_more')}</Button>
        </Link>
      </div>
    </section>
  );
}
