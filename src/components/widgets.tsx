// Language switcher, theme toggle, notification bell.
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Check, Globe, Moon, Sun } from 'lucide-react';
import { useI18n, LANGS, type Lang } from '@/i18n';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from './ui/overlays';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { cn, timeAgo } from '@/lib/utils';

/* ── Language ───────────────────────────────────────────────────────────── */
export function LangSwitcher({ compact }: { compact?: boolean }) {
  const { lang, setLang, t } = useI18n();
  const current = LANGS.find((l) => l.id === lang);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            'focus-ring flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
            compact && 'w-full justify-start',
          )}
          aria-label={t('ui.language')}
        >
          <Globe className="h-4 w-4" />
          {!compact && <span className="hidden sm:inline">{current?.label}</span>}
          {compact && current?.label}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel className="px-2.5 py-1.5 text-xs font-semibold uppercase text-muted-foreground">
          {t('ui.language')}
        </DropdownMenuLabel>
        {LANGS.map((l) => (
          <DropdownMenuItem key={l.id} onSelect={() => setLang(l.id as Lang)} className="justify-between">
            {l.label}
            {lang === l.id && <Check className="h-4 w-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* ── Theme ──────────────────────────────────────────────────────────────── */
export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('medirdv.theme', dark ? 'dark' : 'light');
    } catch {}
  }, [dark]);
  return { dark, setDark, toggle: () => setDark((d) => !d) };
}

export function ThemeToggle({ compact }: { compact?: boolean }) {
  const { dark, toggle } = useTheme();
  const { t } = useI18n();
  return (
    <button
      onClick={toggle}
      aria-label={t('ui.theme')}
      className={cn(
        'focus-ring flex h-9 items-center justify-center rounded-lg text-muted-foreground transition-all hover:bg-muted hover:text-foreground',
        compact ? 'w-full justify-start gap-2 px-2.5' : 'w-9',
      )}
    >
      <motion.span key={dark ? 'moon' : 'sun'} initial={{ rotate: -60, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
        {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </motion.span>
      {compact && <span className="text-sm font-medium">{dark ? t('patient.themeDark') : t('patient.themeLight')}</span>}
    </button>
  );
}

/* ── Notifications bell ─────────────────────────────────────────────────── */
interface NotifItem {
  id: number;
  type: string;
  payload: Record<string, string | number>;
  link?: string | null;
  read: boolean;
  createdAt: string;
}

export function notifText(item: NotifItem, t: (k: string, v?: any) => string) {
  const payload = item.payload || {};
  // Convert server times ('YYYY-MM-DDTHH:MM') to a readable label in fr fallback
  const vars: Record<string, string> = {};
  for (const [k, v] of Object.entries(payload)) {
    vars[k] = typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(v) ? v.replace('T', ' ').slice(0, 16) : String(v);
  }
  return {
    title: t(`notif.${item.type}_title`),
    desc: t(`notif.${item.type}_desc`, vars),
  };
}

export function NotificationBell() {
  const { user } = useAuth();
  const { t } = useI18n();
  const [items, setItems] = useState<NotifItem[]>([]);
  const [unread, setUnread] = useState(0);

  const load = async () => {
    try {
      const data = await api.get<{ items: NotifItem[]; unread: number }>('/notifications?limit=20');
      setItems(data.items);
      setUnread(data.unread);
    } catch {
      /* silent */
    }
  };

  useEffect(() => {
    if (!user) return;
    load();
    const iv = setInterval(load, 45000);
    return () => clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const markAll = async () => {
    try {
      await api.post('/notifications/read', { all: true });
      setItems((xs) => xs.map((x) => ({ ...x, read: true })));
      setUnread(0);
    } catch {}
  };

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="focus-ring relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-all hover:bg-muted hover:text-foreground"
          aria-label={t('ui.notifications')}
        >
          <Bell className="h-[18px] w-[18px]" />
          <AnimatePresence>
            {unread > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -end-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white"
              >
                {unread > 9 ? '9+' : unread}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[340px] p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <span className="text-sm font-semibold">{t('ui.notifications')}</span>
          {unread > 0 && (
            <button onClick={markAll} className="text-xs font-semibold text-primary hover:underline">
              {t('notif.markAllRead')}
            </button>
          )}
        </div>
        <div className="max-h-[340px] overflow-y-auto p-1.5">
          {items.length === 0 && <p className="px-3 py-8 text-center text-sm text-muted-foreground">{t('notif.empty')}</p>}
          {items.map((n, i) => {
            const { title, desc } = notifText(n, t);
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
              >
                <Link
                  to={n.link || '#'}
                  onClick={markAll}
                  className={cn(
                    'flex flex-col gap-0.5 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted',
                    !n.read && 'bg-primary/5',
                  )}
                >
                  <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                    <span className="truncate">{title}</span>
                    {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />}
                  </span>
                  <span className="line-clamp-2 text-xs text-muted-foreground">{desc}</span>
                  <span className="text-[10px] text-muted-foreground/70">{timeAgo(n.createdAt, 'en')}</span>
                </Link>
              </motion.div>
            );
          })}
        </div>
        <DropdownMenuSeparator />
        <Link
          to={user.role === 'patient' ? '/patient/notifications' : user.role === 'doctor' ? '/doctor/notifications' : '/admin/appointments'}
          className="block px-4 py-2.5 text-center text-xs font-semibold text-primary hover:bg-primary/5"
        >
          {t('common.viewAll')}
        </Link>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
