'use client';

import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockCareJournal } from '@/lib/mock-data/care-journal';
import { CareJournalEntry } from '@/components/portal/CareJournalEntry';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function CareJournalPage() {
  const t = useTranslations('portal');

  return (
    <>
      <PortalHeader title={t('care_journal')} subtitle={t('confirmed_only')} />
      <div className="p-6 lg:p-8">
        <div className="mb-6 max-w-xs">
          <Label htmlFor="date">Ngày</Label>
          <Input id="date" type="date" defaultValue="2025-05-20" className="mt-1 text-base" />
        </div>
        <Card className="border-[var(--border)] bg-surface">
          <CardHeader>
            <CardTitle className="text-lg text-navy">{t('care_journal')}</CardTitle>
          </CardHeader>
          <CardContent>
            {mockCareJournal.length === 0 ? (
              <p className="text-base text-muted-foreground">{t('empty_state')}</p>
            ) : (
              mockCareJournal.map((entry) => (
                <CareJournalEntry key={entry.date} entry={entry} label={entry.date} />
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
