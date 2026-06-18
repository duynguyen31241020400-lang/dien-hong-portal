import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { HeroSection } from '@/components/public/HeroSection';
import { ValueProps } from '@/components/public/ValueProps';
import { PortalRolesSection } from '@/components/public/PortalRolesSection';
import { NewsSection } from '@/components/public/NewsSection';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const t = useTranslations('home');

  return (
    <>
      <HeroSection />
      <ValueProps />
      <PortalRolesSection />
      <NewsSection />
      <section className="bg-accent py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <h2 className="text-3xl font-bold">{t('cta_banner_title')}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">{t('cta_banner_desc')}</p>
          <Link href="/contact" className="mt-8 inline-block">
            <Button size="lg" variant="secondary" className="text-base">
              {t('cta_contact')}
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
