'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggle = () => {
    router.replace(pathname, { locale: locale === 'vi' ? 'en' : 'vi' });
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggle}
      className="gap-2 text-base"
      aria-label="Switch language"
    >
      <Globe className="h-4 w-4" />
      {locale === 'vi' ? 'EN' : 'VI'}
    </Button>
  );
}
