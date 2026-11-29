import { LoaderCircle } from 'lucide-react';

export function Spinner({ className = 'h-5 w-5' }: { className?: string }) {
  return <LoaderCircle className={`animate-spin ${className}`} aria-hidden />;
}

export function PageSpinner({ label = 'Đang tải…' }: { label?: string }) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center gap-3 text-muted" role="status">
      <Spinner className="h-6 w-6 text-amber" />
      <span className="text-sm">{label}</span>
    </div>
  );
}
