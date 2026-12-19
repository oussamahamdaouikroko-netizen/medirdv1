import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, KeyRound, LogOut, Palette, UserRound } from 'lucide-react';
import { useI18n } from '@/i18n';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/lib/toast';
import { PageTransition, EmptyState, AvatarUser } from '@/components/shared';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label, PageHeader, Badge, Skeleton } from '@/components/ui/primitives';
import { LANGS } from '@/i18n';
import { ThemeToggle } from '@/components/widgets';
import { WILAYAS, communesOf } from '@/data/algeria';
import { Select as OverlaySelect, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/overlays';
import { formatDate, cn } from '@/lib/utils';

/* ══════════════════════════════════════════════════════════════════════════
   Patient · Personal profile
   ══════════════════════════════════════════════════════════════════════════ */
export function PatientProfile() {
  const { t, lang } = useI18n();
  const { user, reload } = useAuth();
  const { toast } = useToast();
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', wilaya: '', commune: '' });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phone: user.phone || '',
        wilaya: user.wilaya || '',
        commune: user.commune || '',
      });
    }
  }, [user]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.put('/me/profile', form);
      await reload();
      toast({ variant: 'success', title: t('patient.profileSaved') });
    } catch (err) {
      toast({ variant: 'error', title: t('common.error'), description: err instanceof ApiError ? err.message : '' });
    } finally {
      setBusy(false);
    }
  };

  const communes = form.wilaya ? communesOf(form.wilaya) : [];

  return (
    <PageTransition>
      <PageHeader title={t('side.personalProfile')} />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserRound className="h-4 w-4 text-primary" /> {t('patient.personalInfo')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>{t('auth.firstName')}</Label>
                <Input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} required />
              </div>
              <div>
                <Label>{t('auth.lastName')}</Label>
                <Input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} required />
              </div>
              <div>
                <Label>{t('common.email')}</Label>
                <Input value={user?.email || ''} disabled />
              </div>
              <div>
                <Label>{t('common.phone')}</Label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="0550 12 34 56" />
              </div>
              <div>
                <Label>{t('common.wilaya')}</Label>
                <OverlaySelect value={form.wilaya || 'none'} onValueChange={(v) => setForm({ ...form, wilaya: v === 'none' ? '' : v, commune: '' })}>
                  <SelectTrigger>
                    <SelectValue placeholder={t('auth.selectWilaya')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">{t('auth.selectWilaya')}</SelectItem>
                    {WILAYAS.map((w) => (
                      <SelectItem key={w.code} value={w.code}>
                        {w.code} — {lang === 'ar' ? w.ar : w.fr}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </OverlaySelect>
              </div>
              <div>
                <Label>{t('common.commune')}</Label>
                <OverlaySelect value={form.commune || 'none'} onValueChange={(v) => setForm({ ...form, commune: v === 'none' ? '' : v })} disabled={!form.wilaya}>
                  <SelectTrigger>
                    <SelectValue placeholder={t('auth.selectCommune')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">{t('auth.selectCommune')}</SelectItem>
                    {communes.map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        {lang === 'ar' ? c.ar : c.fr}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </OverlaySelect>
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" loading={busy}>
                  <Check className="h-4 w-4" /> {t('common.save')}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardContent className="flex flex-col items-center py-8 text-center">
            <AvatarUser first={user?.firstName} last={user?.lastName} size={84} ring />
            <h3 className="mt-4 font-bold">
              {user?.firstName} {user?.lastName}
            </h3>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <Badge variant="secondary" className="mt-3">
              {t(`role.${user?.role || 'patient'}`)}
            </Badge>
            <p className="mt-4 text-xs text-muted-foreground">
              {t('patient.memberSince', { date: user?.createdAt ? formatDate(user.createdAt.slice(0, 10), lang) : '—' })}
            </p>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   Notifications (shared page for patient & doctor roles)
   ══════════════════════════════════════════════════════════════════════════ */
interface Notif {
  id: number;
  type: string;
  payload: Record<string, string | number>;
  link?: string | null;
  read: boolean;
  createdAt: string;
}

export function NotificationsPage() {
  const { t } = useI18n();
  const { toast } = useToast();
  const [items, setItems] = useState<Notif[]>([]);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .get<{ items: Notif[]; unread: number }>('/notifications?limit=60')
      .then((r) => {
        setItems(r.items);
        setUnread(r.unread);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const markAll = async () => {
    try {
      await api.post('/notifications/read', { all: true });
      setItems((xs) => xs.map((x) => ({ ...x, read: true })));
      setUnread(0);
      toast({ variant: 'success', title: t('notif.markAllRead') });
    } catch {}
  };

  return (
    <PageTransition>
      <PageHeader
        title={t('side.notifications')}
        description={unread ? t('ui.unread', { count: unread }) : undefined}
        actions={
          unread > 0 ? (
            <Button variant="outline" onClick={markAll}>
              <Check className="h-4 w-4" /> {t('notif.markAllRead')}
            </Button>
          ) : undefined
        }
      />
      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState title={t('notif.empty')} description={t('notif.emptyDesc')} />
      ) : (
        <div className="space-y-2.5">
          {items.map((n, i) => {
            const { title, desc } = notifHelpers(n, t);
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.04, 0.4) }}
                className={cn(
                  'flex items-start gap-3.5 rounded-xl border bg-card p-4 shadow-soft transition-all hover:shadow-card',
                  !n.read && 'border-primary/30 bg-primary/[0.03]',
                )}
              >
                <span className={cn('mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg', n.read ? 'bg-muted text-muted-foreground' : 'bg-primary/10 text-primary')}>
                  <BellIcon />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 text-sm font-bold">
                    {title}
                    {!n.read && <span className="h-2 w-2 rounded-full bg-primary" />}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-muted-foreground">{desc}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground/60">{n.createdAt.replace('T', ' ').slice(0, 16)}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </PageTransition>
  );
}

function BellIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

function notifHelpers(item: Notif, t: (k: string, v?: any) => string) {
  const vars: Record<string, string> = {};
  for (const [k, v] of Object.entries(item.payload || {})) {
    vars[k] = typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(v) ? v.replace('T', ' ').slice(0, 16) : String(v);
  }
  const titleKey = `notif.${item.type}_title`;
  const descKey = `notif.${item.type}_desc`;
  return { title: t(titleKey), desc: t(descKey, vars) };
}

/* ══════════════════════════════════════════════════════════════════════════
   Settings (shared: theme, language, password, session)
   ══════════════════════════════════════════════════════════════════════════ */
export function SettingsPage() {
  const { t, lang, setLang } = useI18n();
  const { logout } = useAuth();
  const { toast } = useToast();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (next !== confirm) {
      toast({ variant: 'error', title: t('err.passwordMatch') });
      return;
    }
    setBusy(true);
    try {
      await api.put('/me/password', { currentPassword: current, newPassword: next });
      toast({ variant: 'success', title: t('patient.passwordUpdated') });
      setCurrent('');
      setNext('');
      setConfirm('');
    } catch (err) {
      toast({ variant: 'error', title: t('common.error'), description: err instanceof ApiError ? err.message : '' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <PageTransition>
      <PageHeader title={t('common.settings')} />
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Appearance & language */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-4 w-4 text-primary" /> {t('patient.appearance')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center justify-between rounded-xl border p-3.5">
              <div>
                <p className="text-sm font-semibold">{t('patient.theme')}</p>
                <p className="text-xs text-muted-foreground">{t('patient.themeLight')} / {t('patient.themeDark')}</p>
              </div>
              <ThemeToggle />
            </div>
            <div>
              <Label>{t('patient.languageSection')}</Label>
              <p className="mb-2 text-xs text-muted-foreground">{t('patient.languageDesc')}</p>
              <div className="grid grid-cols-3 gap-2">
                {LANGS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setLang(l.id)}
                    className={cn(
                      'focus-ring rounded-xl border px-3 py-2.5 text-sm font-bold transition-all',
                      lang === l.id ? 'border-primary bg-primary/8 text-primary shadow-soft' : 'hover:border-primary/40',
                    )}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Password */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-primary" /> {t('patient.changePassword')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={changePassword} className="space-y-4">
              <div>
                <Label>{t('patient.currentPassword')}</Label>
                <Input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} required autoComplete="current-password" />
              </div>
              <div>
                <Label>
                  {t('patient.newPassword')} <span className="text-[11px] text-muted-foreground">({t('auth.passwordHint')})</span>
                </Label>
                <Input type="password" value={next} onChange={(e) => setNext(e.target.value)} required autoComplete="new-password" />
              </div>
              <div>
                <Label>{t('auth.confirmPassword')}</Label>
                <Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required autoComplete="new-password" />
              </div>
              <Button type="submit" loading={busy}>
                {t('patient.updatePassword')}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Session */}
        <Card className="lg:col-span-2">
          <CardContent className="flex flex-col items-start justify-between gap-4 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold">{t('patient.dangerZone')}</p>
              <p className="text-xs text-muted-foreground">{t('patient.signOutAll')}</p>
            </div>
            <Button
              variant="destructive"
              onClick={async () => {
                await logout();
                window.location.href = '/login';
              }}
            >
              <LogOut className="h-4 w-4" /> {t('common.logout')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}
