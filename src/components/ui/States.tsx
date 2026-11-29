import type { ReactNode } from 'react';
import { CircleAlert, Inbox } from 'lucide-react';

export function EmptyState({
  title,
  description,
  action,
  tone = 'light',
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  tone?: 'light' | 'dark';
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-12 text-center ${
        tone === 'dark' ? 'border-white/15 text-stone-300' : 'border-stone-300 text-muted'
      }`}
    >
      <Inbox className="mb-3 h-8 w-8 opacity-60" aria-hidden />
      <p className={`font-medium ${tone === 'dark' ? 'text-cream' : 'text-charcoal'}`}>{title}</p>
      {description && <p className="mt-1 max-w-md text-sm">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, action }: { message: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-red-200 bg-red-50/60 px-6 py-8 text-center">
      <CircleAlert className="h-7 w-7 text-red-600" aria-hidden />
      <p className="max-w-lg text-sm text-red-800">{message}</p>
      {action}
    </div>
  );
}

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'green' | 'amber' }) {
  const tones = {
    neutral: 'bg-stone-100 text-stone-600',
    green: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
    amber: 'bg-amber-50 text-amber-800 ring-1 ring-amber-200',
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}
