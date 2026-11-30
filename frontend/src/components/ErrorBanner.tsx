import { HiArrowPath, HiExclamationTriangle } from 'react-icons/hi2';

interface ErrorBannerProps {
  message: string;
  onRetry: () => void;
}

export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-300">
      <div className="flex items-center gap-2">
        <HiExclamationTriangle className="h-5 w-5 shrink-0" />
        <span>{message}</span>
      </div>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-amber-500/30"
      >
        <HiArrowPath className="h-4 w-4" />
        Retry
      </button>
    </div>
  );
}
