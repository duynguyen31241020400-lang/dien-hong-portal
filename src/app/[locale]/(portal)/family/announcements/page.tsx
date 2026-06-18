import { PortalHeader } from '@/components/portal/PortalHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockAnnouncements } from '@/lib/mock-data/announcements';
import { Bell } from 'lucide-react';

export default function AnnouncementsPage() {
  return (
    <>
      <PortalHeader title="Thông báo" />
      <div className="space-y-4 p-6 lg:p-8">
        {mockAnnouncements.map((item) => (
          <Card key={item.id} className="border-[var(--border)] bg-surface">
            <CardHeader className="flex flex-row items-start gap-3">
              <Bell className={`mt-1 h-5 w-5 ${item.priority === 'important' ? 'text-urgent' : 'text-accent'}`} />
              <div>
                <CardTitle className="text-lg text-navy">{item.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{item.date}</p>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-base text-muted-foreground">{item.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
