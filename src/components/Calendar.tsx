// Calendar components: month grid (booking + schedule views).
import { motion, AnimatePresence } from 'framer-motion';
import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn, addDays, weekdayOf, nowDZ } from '@/lib/utils';
import { useI18n } from '@/i18n';

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function monthLabel(year: number, month: number, lang: string) {
  const locale = lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-FR' : 'en-GB';
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month, 1)),
  );
}

export interface CalendarProps {
  selected?: string | null;
  onSelect?: (date: string) => void;
  /** date → 'available' | 'busy' | 'disabled' | undefined */
  dayStatus?: (date: string) => 'available' | 'busy' | 'disabled' | undefined;
  minDate?: string;
  maxDate?: string;
  className?: string;
  compact?: boolean;
}

export function Calendar({
  selected,
  onSelect,
  dayStatus,
  minDate,
  maxDate,
  className,
  compact,
}: CalendarProps) {
  const { lang, t } = useI18n();
  const today = nowDZ().date;
  const [cursor, setCursor] = useState(() => {
    const base = selected || today;
    const [y, m] = base.split('-').map(Number);
    return { year: y, month: m - 1 };
  });
  const [direction, setDirection] = useState(0);

  const weekdays = useMemo(() => ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'].map((d) => t(`ui.${d}`)), [t]);

  // Build a 6×7 grid starting on Sunday
  const days = useMemo(() => {
    const first = new Date(Date.UTC(cursor.year, cursor.month, 1));
    const start = first.getUTCDay(); // 0=Sun
    const grid: (string | null)[] = [];
    for (let i = 0; i < start; i++) grid.push(null);
    const dim = new Date(Date.UTC(cursor.year, cursor.month + 1, 0)).getUTCDate();
    for (let d = 1; d <= dim; d++) {
      grid.push(`${cursor.year}-${String(cursor.month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
    }
    while (grid.length % 7 !== 0) grid.push(null);
    return grid;
  }, [cursor]);

  const step = (dir: number) => {
    setDirection(dir);
    setCursor((c) => {
      let m = c.month + dir;
      let y = c.year;
      if (m < 0) {
        m = 11;
        y--;
      }
      if (m > 11) {
        m = 0;
        y++;
      }
      return { year: y, month: m };
    });
  };

  const canGoBack = useMemo(() => {
    if (!minDate) return true;
    const [y, m] = minDate.split('-').map(Number);
    return cursor.year * 12 + cursor.month > (y - 1) * 12 + (m - 1);
  }, [cursor, minDate]);

  return (
    <div className={cn('select-none', className)}>
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={!canGoBack}
          aria-label={t('common.previous')}
          className="focus-ring rounded-lg border p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" />
        </button>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={`${cursor.year}-${cursor.month}`}
            initial={{ opacity: 0, y: direction >= 0 ? 10 : -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: direction >= 0 ? -10 : 10 }}
            transition={{ duration: 0.18 }}
            className="text-sm font-semibold capitalize"
          >
            {monthLabel(cursor.year, cursor.month, lang)}
          </motion.span>
        </AnimatePresence>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label={t('common.next')}
          className="focus-ring rounded-lg border p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"
        >
          <ChevronRight className="h-4 w-4 rtl:-scale-x-100" />
        </button>
      </div>

      <div className="mb-1 grid grid-cols-7 gap-1">
        {weekdays.map((d) => (
          <div key={d} className="py-1 text-center text-[11px] font-bold uppercase tracking-wider text-muted-foreground/70">
            {compact ? d.slice(0, 1) : d}
          </div>
        ))}
      </div>

      <motion.div key={`${cursor.year}-${cursor.month}-grid`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-7 gap-1">
        {days.map((date, i) => {
          if (!date) return <div key={`e${i}`} className="h-9" />;
          const status = dayStatus?.(date);
          const isPast = minDate ? date < minDate : date < today;
          const isBeyond = maxDate ? date > maxDate : false;
          const disabled = isPast || isBeyond || status === 'disabled';
          const isSelected = selected === date;
          const isToday = date === today;
          const available = status === 'available';
          return (
            <motion.button
              key={date}
              type="button"
              whileTap={disabled ? undefined : { scale: 0.9 }}
              disabled={disabled}
              onClick={() => onSelect?.(date)}
              className={cn(
                'focus-ring relative flex h-9 items-center justify-center rounded-lg text-sm font-medium transition-colors',
                disabled && 'cursor-not-allowed text-muted-foreground/35 line-through decoration-1',
                !disabled && !isSelected && 'hover:bg-primary/10 hover:text-primary',
                isToday && !isSelected && 'ring-1 ring-primary/40',
                isSelected && 'bg-primary font-bold text-primary-foreground shadow-soft',
                available && !isSelected && 'bg-success/10 text-success dark:text-success/90',
              )}
            >
              {Number(date.slice(8))}
              {available && !isSelected && (
                <span className="absolute bottom-1 h-1 w-1 rounded-full bg-success" aria-hidden />
              )}
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}

/** Horizontal scrolling date strip used in booking & today views. */
export function DateStrip({
  days,
  selected,
  onSelect,
  statusOf,
  className,
}: {
  days: string[];
  selected: string;
  onSelect: (d: string) => void;
  statusOf?: (d: string) => number; // available slot count
  className?: string;
}) {
  const { lang, t } = useI18n();
  const locale = lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-FR' : 'en-GB';
  return (
    <div className={cn('-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', className)}>
      {days.map((d, i) => {
        const dt = new Date(d + 'T00:00:00Z');
        const wd = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }).format(dt);
        const day = Number(d.slice(8));
        const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' }).format(dt);
        const count = statusOf?.(d);
        const isSelected = d === selected;
        return (
          <motion.button
            key={d}
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(d)}
            className={cn(
              'focus-ring flex min-w-[64px] flex-col items-center gap-0.5 rounded-xl border px-2.5 py-2.5 transition-all',
              isSelected
                ? 'border-primary bg-primary text-primary-foreground shadow-soft'
                : 'bg-card text-foreground hover:border-primary/40 hover:bg-primary/5',
              count === 0 && !isSelected && 'opacity-50',
            )}
          >
            <span className="text-[11px] font-semibold uppercase opacity-70">{i === 0 ? t('common.today') : wd}</span>
            <span className="text-lg font-bold leading-none">{day}</span>
            <span className="text-[10px] opacity-70">{month}</span>
            {count !== undefined && (
              <span className={cn('mt-0.5 h-1.5 w-1.5 rounded-full', count > 0 ? 'bg-success' : 'bg-muted-foreground/40')} />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

/** Next 7/14 days from today as YYYY-MM-DD strings. */
export function upcomingDays(n: number): string[] {
  const today = nowDZ().date;
  return Array.from({ length: n }, (_, i) => addDays(today, i));
}

export function isWeekend(date: string) {
  const wd = weekdayOf(date);
  return wd === 5; // Friday — common half day; informational only
}
