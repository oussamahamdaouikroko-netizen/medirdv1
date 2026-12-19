import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';
import { cn } from './utils';

type ToastVariant = 'success' | 'error' | 'info';
interface Toast {
  id: number;
  variant: ToastVariant;
  title: string;
  description?: string;
}

const ToastContext = createContext<{
  toast: (t: { variant?: ToastVariant; title: string; description?: string }) => void;
} | null>(null);

let nextId = 1;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const toast = useCallback(
    ({ variant = 'info', title, description }: { variant?: ToastVariant; title: string; description?: string }) => {
      const id = nextId++;
      setToasts((t) => [...t.slice(-3), { id, variant, title, description }]);
      setTimeout(() => dismiss(id), variant === 'error' ? 6000 : 4200);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex flex-col items-center gap-2 px-4 sm:items-end sm:right-4 sm:left-auto"
        role="status"
        aria-live="polite"
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 500, damping: 34 }}
              className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border bg-card p-4 shadow-lift"
            >
              <span
                className={cn(
                  'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                  t.variant === 'success' && 'bg-success/10 text-success',
                  t.variant === 'error' && 'bg-destructive/10 text-destructive',
                  t.variant === 'info' && 'bg-primary/10 text-primary',
                )}
              >
                {t.variant === 'success' ? (
                  <CheckCircle2 className="h-4.5 w-4.5" size={18} />
                ) : t.variant === 'error' ? (
                  <XCircle size={18} />
                ) : (
                  <Info size={18} />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-tight">{t.title}</p>
                {t.description && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t.description}</p>}
              </div>
              <button
                onClick={() => dismiss(t.id)}
                className="focus-ring -m-1 rounded-md p-1 text-muted-foreground hover:text-foreground"
                aria-label="Dismiss"
              >
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
