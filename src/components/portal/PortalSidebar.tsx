'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { Menu, LogOut, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  getRoleFromPath,
  portalNavConfig,
  roleDisplayNames,
  roleUserNames,
} from '@/lib/portal-nav';

export function PortalSidebar() {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations('portal');
  const [open, setOpen] = useState(false);
  const role = getRoleFromPath(pathname);
  const navItems = portalNavConfig[role];
  const roleName = roleDisplayNames[role][locale as 'vi' | 'en'];
  const userName = roleUserNames[role];

  const NavContent = () => (
    <>
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-5">
        <Heart className="h-6 w-6 text-accent" />
        <div>
          <p className="font-semibold text-white">Diên Hồng</p>
          <p className="text-sm text-white/70">{t('unified_portal')}</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isDashboard = item.href === `/${role}`;
          const active = isDashboard
            ? pathname === item.href
            : pathname.startsWith(item.href);
          const label = locale === 'vi' ? item.labelVi : item.labelEn;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-base transition-colors',
                active
                  ? 'border-l-4 border-accent bg-navy-hover pl-2 text-white'
                  : 'text-white/80 hover:bg-navy-hover hover:text-white'
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-sm font-semibold text-white">
            {userName.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-medium text-white">{userName}</p>
            <span className="inline-block rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent">
              {roleName}
            </span>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start text-white/80 hover:bg-navy-hover hover:text-white"
        >
          <LogOut className="mr-2 h-4 w-4" />
          {t('logout')}
        </Button>
      </div>
    </>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 flex-col bg-navy lg:flex">
        <NavContent />
      </aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          className="fixed left-4 top-4 z-40 inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </SheetTrigger>
        <SheetContent side="left" className="w-64 border-0 bg-navy p-0 text-white">
          <NavContent />
        </SheetContent>
      </Sheet>
    </>
  );
}
