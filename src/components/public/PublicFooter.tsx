import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Heart } from 'lucide-react';

export function PublicFooter() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="border-t border-[var(--border)] bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Heart className="h-6 w-6 text-accent" />
              <span className="text-lg font-semibold">Diên Hồng</span>
            </div>
            <p className="text-base text-white/70">{t('tagline')}</p>
          </div>
          <div>
            <h3 className="mb-4 font-semibold">Liên kết</h3>
            <ul className="space-y-2 text-base text-white/70">
              <li><Link href="/about" className="hover:text-accent">{nav('about')}</Link></li>
              <li><Link href="/services" className="hover:text-accent">{nav('services')}</Link></li>
              <li><Link href="/portal" className="hover:text-accent">{nav('portal')}</Link></li>
              <li><Link href="/contact" className="hover:text-accent">{nav('contact')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold">Liên hệ</h3>
            <p className="text-base text-white/70">Email: lienhe@dienhong.vn</p>
            <p className="text-base text-white/70">Tel: (028) 1234 5678</p>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-8 text-center text-base text-white/60">
          <p>{t('rights')}</p>
          <p className="mt-1">{t('built_by')}</p>
        </div>
      </div>
    </footer>
  );
}
