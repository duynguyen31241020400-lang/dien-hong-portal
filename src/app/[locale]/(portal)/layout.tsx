import { PortalSidebar } from '@/components/portal/PortalSidebar';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[var(--bg)]">
      <PortalSidebar />
      <div className="flex min-w-0 flex-1 flex-col pt-14 lg:pt-0">
        <div className="border-b border-[var(--border)] bg-surface/95 px-4 py-3 backdrop-blur-sm lg:px-6">
          <RoleSwitcher />
        </div>
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
