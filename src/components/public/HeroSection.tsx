'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  const t = useTranslations('home');

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-base text-accent">{t('tagline')}</p>
          <h1 className="text-4xl font-bold leading-tight lg:text-5xl">{t('hero_title')}</h1>
          <p className="mt-6 text-lg text-white/80">{t('hero_subtitle')}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/login">
              <Button size="lg" className="bg-accent text-base hover:bg-accent/90">
                {t('cta_login')}
              </Button>
            </Link>
            <Link href="/portal">
              <Button size="lg" variant="outline" className="border-white/30 bg-transparent text-base text-white hover:bg-white/10">
                {t('cta_learn')}
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
