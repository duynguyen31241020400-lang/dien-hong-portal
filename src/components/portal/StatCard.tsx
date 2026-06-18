import { LucideIcon, TrendingDown, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
  suffix?: string;
}

export function StatCard({ title, value, icon: Icon, trend, suffix }: StatCardProps) {
  return (
    <Card className="border-[var(--border)] bg-surface shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="mt-1 text-2xl font-semibold text-navy">
              {value}
              {suffix && <span className="text-lg">{suffix}</span>}
            </p>
            {trend !== undefined && (
              <div
                className={`mt-2 flex items-center gap-1 text-sm ${trend >= 0 ? 'text-emerald-600' : 'text-red-600'}`}
              >
                {trend >= 0 ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                <span>{trend >= 0 ? '+' : ''}{trend}</span>
              </div>
            )}
          </div>
          <div className="rounded-lg bg-accent/10 p-3">
            <Icon className="h-5 w-5 text-accent" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
