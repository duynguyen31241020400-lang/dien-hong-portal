'use client';

import { Button } from '@/components/ui/button';
import { Calendar, MessageSquare } from 'lucide-react';

interface QuickActionsProps {
  bookVisitLabel: string;
  sendMessageLabel: string;
  onBookVisit?: () => void;
  onSendMessage?: () => void;
}

export function QuickActions({
  bookVisitLabel,
  sendMessageLabel,
  onBookVisit,
  onSendMessage,
}: QuickActionsProps) {
  return (
    <div className="flex flex-col gap-3">
      <Button className="w-full bg-accent hover:bg-accent/90" onClick={onBookVisit}>
        <Calendar className="mr-2 h-4 w-4" />
        {bookVisitLabel}
      </Button>
      <Button variant="outline" className="w-full" onClick={onSendMessage}>
        <MessageSquare className="mr-2 h-4 w-4" />
        {sendMessageLabel}
      </Button>
    </div>
  );
}
