import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { ResidentCard } from '@/components/portal/ResidentCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockResidents, getResidentById } from '@/lib/mock-data/residents';

export default function ResidentPage() {
  const ts = useTranslations('status');
  const resident = getResidentById('1')!;

  return (
    <>
      <PortalHeader title="Thông tin cư dân" />
      <div className="p-6 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <ResidentCard resident={resident} statusLabel={ts('stable')} />
          <Card className="border-[var(--border)] bg-surface">
            <CardHeader>
              <CardTitle className="text-lg text-navy">Chi tiết</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-base">
              <p><span className="font-medium text-navy">Cấp hỗ trợ:</span> {resident.supportLevel}</p>
              <p><span className="font-medium text-navy">Liên hệ chính:</span> {resident.primaryContact}</p>
              <p><span className="font-medium text-navy">Dị ứng:</span> {resident.allergies.join(', ') || 'Không'}</p>
            </CardContent>
          </Card>
        </div>
        <Card className="mt-6 border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">Cư dân khác</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            {mockResidents.slice(1).map((r) => (
              <div key={r.id} className="rounded-lg border border-[var(--border)] p-4">
                <p className="font-medium text-navy">{r.name}</p>
                <p className="text-sm text-muted-foreground">{r.room} · {r.age} tuổi</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
