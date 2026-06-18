import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PortalHeaderProps {
  title?: string;
  subtitle?: string;
}

export function PortalHeader({ title, subtitle }: PortalHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--border)] bg-surface px-6 py-5 lg:px-8">
      <div className="min-w-0 pr-4 lg:ml-0">
        {title && <h1 className="text-xl font-semibold text-navy">{title}</h1>}
        {subtitle && <p className="mt-1 text-base text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell className="h-5 w-5" />
        </Button>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
