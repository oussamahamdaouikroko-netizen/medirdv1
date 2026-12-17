import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { cn, initials } from '@/lib/utils';
import {
  AlertTriangle,
  CalendarX2,
  Heart,
  Inbox,
  Stethoscope,
  Baby,
  Sparkles,
  Flower2,
  Bone,
  Brain,
  Eye,
  Ear,
  Smile,
  Activity,
  Pill,
  Wind,
  Droplets,
  MessagesSquare,
  Accessibility,
  Ribbon,
  Syringe,
  type LucideIcon,
} from 'lucide-react';

/* ── User avatar with deterministic gradient initials ──────────────────── */
const GRADIENTS = [
  'from-brand-500 to-brand-700',
  'from-turquoise-400 to-turquoise-600',
  'from-sky-500 to-indigo-600',
  'from-emerald-400 to-teal-600',
  'from-violet-500 to-purple-600',
  'from-amber-400 to-orange-500',
];

export function AvatarUser({
  first,
  last,
  src,
  size = 40,
  className,
  ring,
}: {
  first?: string | null;
  last?: string | null;
  src?: string | null;
  size?: number;
  className?: string;
  ring?: boolean;
}) {
  const idx = ((first?.charCodeAt(0) || 0) + (last?.charCodeAt(0) || 0)) % GRADIENTS.length;
  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold text-white select-none',
        ring && 'ring-2 ring-white dark:ring-card',
        className,
      )}
      style={{ width: size, height: size, fontSize: Math.max(11, size * 0.36) }}
      aria-hidden
    >
      {src ? (
        <img src={src} alt="" className="h-full w-full object-cover" />
      ) : (
        <div className={cn('flex h-full w-full items-center justify-center bg-gradient-to-br', GRADIENTS[idx])}>
          {initials(first, last)}
        </div>
      )}
    </div>
  );
}

/* ── Status badge ───────────────────────────────────────────────────────── */
const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-warning/15 text-warning dark:text-warning',
  confirmed: 'bg-primary/10 text-primary',
  completed: 'bg-success/12 text-success',
  cancelled: 'bg-muted text-muted-foreground',
  rejected: 'bg-destructive/10 text-destructive',
  reschedule_requested: 'bg-turquoise-500/12 text-turquoise-700 dark:text-turquoise-300',
  paid: 'bg-success/12 text-success',
  unpaid: 'bg-warning/15 text-warning',
};

export function StatusBadge({ status, label, className }: { status: string; label: string; className?: string }) {
  return (
    <motion.span
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide', STATUS_STYLES[status] || 'bg-muted text-muted-foreground', className)}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {label}
    </motion.span>
  );
}

/* ── Empty & error states ───────────────────────────────────────────────── */
export function EmptyState({
  icon = 'inbox',
  title,
  description,
  action,
  className,
}: {
  icon?: 'inbox' | 'calendar' | 'heart' | 'doctor' | 'alert';
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  const icons: Record<string, LucideIcon> = {
    inbox: Inbox,
    calendar: CalendarX2,
    heart: Heart,
    doctor: Stethoscope,
    alert: AlertTriangle,
  };
  const Icon = icons[inboxFallback(icon)] ?? Inbox;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-14 text-center', className)}
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.05 }}
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground"
      >
        <Icon className="h-6 w-6" />
      </motion.div>
      <h3 className="text-base font-semibold">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </motion.div>
  );
}
function inboxFallback(v: string) {
  return v;
}

export function ErrorState({
  title,
  description,
  onRetry,
  className,
}: {
  title: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center rounded-2xl border border-destructive/25 bg-destructive/5 px-6 py-14 text-center', className)}>
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {onRetry && (
        <button
          onClick={onRetry}
          className="focus-ring mt-5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-primary/90"
        >
          Retry
        </button>
      )}
    </div>
  );
}

/* ── Animated counter ───────────────────────────────────────────────────── */
export function CountUp({
  value,
  duration = 1.2,
  className,
  format,
}: {
  value: number;
  duration?: number;
  className?: string;
  format?: (n: number) => string;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / (duration * 1000));
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(Math.round(value * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {format ? format(display) : display.toLocaleString()}
    </span>
  );
}

/* ── Stat card ──────────────────────────────────────────────────────────── */
export function StatCard({
  label,
  value,
  sub,
  icon,
  accent = 'primary',
  delay = 0,
  className,
}: {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  icon: LucideIcon;
  accent?: 'primary' | 'turquoise' | 'success' | 'warning' | 'violet';
  delay?: number;
  className?: string;
}) {
  const accents = {
    primary: 'bg-primary/10 text-primary',
    turquoise: 'bg-turquoise-500/12 text-turquoise-600 dark:text-turquoise-300',
    success: 'bg-success/12 text-success',
    warning: 'bg-warning/15 text-warning',
    violet: 'bg-violet-500/12 text-violet-600 dark:text-violet-300',
  };
  const Icon = icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn('card-hover group rounded-2xl border bg-card p-5 shadow-soft', className)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-muted-foreground">{label}</p>
          <p className="mt-1.5 text-[1.65rem] font-bold leading-none tracking-tight">{value}</p>
          {sub && <div className="mt-2 text-xs text-muted-foreground">{sub}</div>}
        </div>
        <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105', accents[accent])}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </motion.div>
  );
}

/* ── Specialty icon resolver ────────────────────────────────────────────── */
const ICONS: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  'heart-pulse': Heart,
  sparkles: Sparkles,
  baby: Baby,
  'flower-2': Flower2,
  bone: Bone,
  brain: Brain,
  eye: Eye,
  ear: Ear,
  smile: Smile,
  activity: Activity,
  pill: Pill,
  wind: Wind,
  droplets: Droplets,
  'messages-square': MessagesSquare,
  accessibility: Accessibility,
  ribbon: Ribbon,
  syringe: Syringe,
};

export function SpecialtyIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Stethoscope;
  return <Icon className={className} />;
}

/* ── Section heading (public pages) ─────────────────────────────────────── */
export function SectionHeading({
  badge,
  title,
  subtitle,
  center = true,
  className,
}: {
  badge?: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={cn('mb-10 max-w-2xl', center && 'mx-auto text-center', className)}
    >
      {badge && (
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
          {badge}
        </span>
      )}
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl sm:tracking-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">{subtitle}</p>}
    </motion.div>
  );
}

/* ── Route-level page transition wrapper ────────────────────────────────── */
export function PageTransition({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
