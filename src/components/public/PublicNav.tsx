'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { Heart, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';

const navLinks = [
  { href: '/', key: 'home' as const },
  { href: '/about', key: 'about' as const },
  { href: '/services', key: 'services' as const },
  { href: '/portal', key: 'portal' as const },
  { href: '/news', key: 'news' as const },
  { href: '/contact', key: 'contact' as const },
];

export function PublicNav() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => setOpen(false)}
          className={cn(
            'text-base font-medium transition-colors hover:text-accent',
            mobile ? 'block py-2' : '',
            pathname === link.href ? 'text-accent' : 'text-navy'
          )}
        >
          {t(link.key)}
        </Link>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Heart className="h-7 w-7 text-accent" />
          <span className="text-lg font-semibold text-navy">Diên Hồng</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Link href="/login" className="hidden sm:block">
            <Button variant="ghost" className="text-base">
              {t('login')}
            </Button>
          </Link>
          <Link href="/register">
            <Button className="hidden bg-accent text-base hover:bg-accent/90 sm:inline-flex">
              {t('register')}
            </Button>
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted lg:hidden"
              aria-label="Menu"
            >
              <Menu className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <nav className="mt-8 flex flex-col gap-4">
                <NavLinks mobile />
                <Link href="/login" onClick={() => setOpen(false)}>
                  <Button variant="outline" className="w-full">
                    {t('login')}
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setOpen(false)}>
                  <Button className="w-full bg-accent hover:bg-accent/90">
                    {t('register')}
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
