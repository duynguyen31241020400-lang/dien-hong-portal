'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

const roles = [
  { key: 'family', href: '/family', labelKey: 'role_family' as const },
  { key: 'medical', href: '/medical', labelKey: 'role_medical' as const },
  { key: 'rehab', href: '/rehab', labelKey: 'role_rehab' as const },
  { key: 'community', href: '/community', labelKey: 'role_community' as const },
  { key: 'transport', href: '/transport', labelKey: 'role_transport' as const },
  { key: 'admin', href: '/admin', labelKey: 'role_admin' as const },
];

export function RoleSwitcher() {
  const t = useTranslations('portal');
  const pathname = usePathname();

  const activeRole = roles.find((r) => pathname.startsWith(r.href))?.key ?? 'family';

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 px-2 py-1">
      <span className="text-sm text-muted-foreground">{t('demo_banner')}:</span>
      {roles.map((role) => (
        <Link
          key={role.key}
          href={role.href}
          className={cn(
            'rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
            activeRole === role.key
              ? 'bg-accent text-white'
              : 'bg-secondary text-navy hover:bg-accent/10'
          )}
        >
          {t(role.labelKey)}
        </Link>
      ))}
    </div>
  );
}
