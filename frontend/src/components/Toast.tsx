import { AnimatePresence, motion } from 'framer-motion';
import { HiCheckCircle, HiXCircle, HiXMark } from 'react-icons/hi2';

export interface ToastState {
  type: 'success' | 'error';
  message: string;
}

interface ToastProps {
  toast: ToastState | null;
  onClose: () => void;
}

export function Toast({ toast, onClose }: ToastProps) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900"
        >
          {toast.type === 'success' ? (
            <HiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
          ) : (
            <HiXCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
          )}
          <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
            {toast.message}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notification"
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <HiXMark className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
