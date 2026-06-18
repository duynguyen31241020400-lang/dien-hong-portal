import { useTranslations } from 'next-intl';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { ResidentCard } from '@/components/portal/ResidentCard';
import { CareJournalEntry } from '@/components/portal/CareJournalEntry';
import { QuickActions } from '@/components/portal/QuickActions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockResidents } from '@/lib/mock-data/residents';
import { mockCareJournal } from '@/lib/mock-data/care-journal';
import { mockUpcomingEvents } from '@/lib/mock-data/schedules';
import { Utensils, Activity, Pill, Moon, Calendar } from 'lucide-react';
import { Link } from '@/i18n/navigation';

export default function FamilyDashboard() {
  const t = useTranslations('portal');
  const ts = useTranslations('status');
  const resident = mockResidents[0];
  const latestJournal = mockCareJournal.slice(0, 3);
  const todayEntry = mockCareJournal[0];

  const summaryItems = [
    { icon: Utensils, label: t('meals'), value: todayEntry.meals },
    { icon: Activity, label: t('activities'), value: todayEntry.activities },
    { icon: Pill, label: t('medication'), value: todayEntry.medication },
    { icon: Moon, label: t('sleep'), value: todayEntry.sleep },
  ];

  return (
    <>
      <PortalHeader
        title={`${t('welcome')}, Nguyễn Văn Minh`}
        subtitle={t('today_summary')}
      />
      <div className="grid gap-6 p-6 lg:grid-cols-12 lg:p-8">
        <div className="lg:col-span-3">
          <ResidentCard resident={resident} statusLabel={ts('stable')} />
        </div>
        <div className="space-y-6 lg:col-span-6">
          <Card className="border-[var(--border)] bg-surface">
            <CardHeader>
              <CardTitle className="text-lg text-navy">{t('today_summary')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {summaryItems.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between border-b border-[var(--border)] py-2 last:border-0">
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-accent" />
                    <span className="text-base text-navy">{label}</span>
                  </div>
                  <span className="text-base font-medium text-navy">{value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="border-[var(--border)] bg-surface">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg text-navy">{t('care_journal')}</CardTitle>
              <Link href="/family/care-journal" className="text-sm text-accent hover:underline">
                Xem tất cả
              </Link>
            </CardHeader>
            <CardContent>
              {latestJournal.map((entry) => (
                <CareJournalEntry key={entry.date} entry={entry} label={entry.date} />
              ))}
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6 lg:col-span-3">
          <Card className="border-[var(--border)] bg-surface">
            <CardHeader>
              <CardTitle className="text-lg text-navy">{t('upcoming')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockUpcomingEvents.map((event) => (
                <div key={event.id} className="flex gap-3 border-b border-[var(--border)] py-2 last:border-0">
                  <Calendar className="h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="text-base font-medium text-navy">{event.title}</p>
                    <p className="text-sm text-muted-foreground">{event.date} · {event.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="border-[var(--border)] bg-surface">
            <CardHeader>
              <CardTitle className="text-lg text-navy">{t('quick_actions')}</CardTitle>
            </CardHeader>
            <CardContent>
              <QuickActions
                bookVisitLabel={t('book_visit')}
                sendMessageLabel={t('send_message')}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
