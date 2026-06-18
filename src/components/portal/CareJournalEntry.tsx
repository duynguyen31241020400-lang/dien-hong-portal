import { ClipboardList } from 'lucide-react';
import type { CareJournalEntry as CareJournalEntryType } from '@/lib/mock-data/care-journal';

interface CareJournalEntryProps {
  entry: CareJournalEntryType;
  label: string;
}

export function CareJournalEntry({ entry, label }: CareJournalEntryProps) {
  return (
    <div className="flex gap-3 border-b border-[var(--border)] py-3 last:border-0">
      <div className="mt-1 rounded-lg bg-accent/10 p-2">
        <ClipboardList className="h-4 w-4 text-accent" />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="font-medium text-navy">{label}</p>
          <span className="text-sm text-muted-foreground">{entry.date}</span>
        </div>
        <p className="mt-1 text-base text-muted-foreground">{entry.notes}</p>
        <p className="mt-1 text-sm text-muted-foreground">{entry.recordedBy}</p>
      </div>
    </div>
  );
}
