import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarCheck,
  CalendarPlus,
  Clock,
  Heart,
  History,
  MessageCircle,
  Search,
  Star,
  UserRound,
  X,
} from 'lucide-react';
import { useI18n } from '@/i18n';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/lib/toast';
import { PageTransition, EmptyState, StatCard, AvatarUser, StatusBadge } from '@/components/shared';
import { AppointmentCard, AppointmentVM, WhatsAppLink } from '@/components/AppointmentCard';
import { Button, Card, CardContent, CardHeader, CardTitle, Label, Textarea, Badge, PageHeader, Skeleton, Input } from '@/components/ui/primitives';
import { Dialog, DialogContent } from '@/components/ui/overlays';
import { DateStrip, upcomingDays } from '@/components/Calendar';
import { cn, formatDate, formatDateTime, nowDZ } from '@/lib/utils';

/* ══════════════════════════════════════════════════════════════════════════
   Patient · Overview
   ══════════════════════════════════════════════════════════════════════════ */
interface Stats {
  upcoming: number;
  past: number;
  favorites: number;
  next: AppointmentVM | null;
  byStatus: Record<string, number>;
}

export function PatientOverview() {
  const { t, lang } = useI18n();
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);
  const [upcoming, setUpcoming] = useState<AppointmentVM[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    Promise.all([
      api.get<Stats>('/me/stats'),
      api.get<{ items: AppointmentVM[] }>('/appointments/mine?filter=upcoming'),
    ])
      .then(([s, a]) => {
        setStats(s);
        setUpcoming(a.items.slice(0, 4));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  return (
    <PageTransition>
      <PageHeader
        title={t('patient.hello', { name: user?.firstName || '' })}
        description={t('patient.helloDesc')}
        actions={
          <Link to="/patient/book">
            <Button>
              <CalendarPlus className="h-4 w-4" /> {t('patient.bookVisit')}
            </Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t('patient.statUpcoming')} value={stats?.upcoming ?? '…'} icon={CalendarCheck} accent="primary" delay={0} />
        <StatCard label={t('patient.statPast')} value={stats?.past ?? '…'} icon={History} accent="turquoise" delay={0.07} />
        <StatCard label={t('patient.statFavorites')} value={stats?.favorites ?? '…'} icon={Heart} accent="warning" delay={0.14} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Next appointment / upcoming */}
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>{t('patient.nextAppointment')}</CardTitle>
            <Link to="/patient/appointments" className="text-xs font-bold text-primary hover:underline">
              {t('common.viewAll')}
            </Link>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
              </div>
            ) : upcoming.length === 0 ? (
              <EmptyState
                icon="calendar"
                title={t('patient.noUpcoming')}
                description={t('patient.noUpcomingDesc')}
                action={
                  <Link to="/patient/book">
                    <Button size="sm">{t('patient.bookVisit')}</Button>
                  </Link>
                }
              />
            ) : (
              <div className="space-y-3">
                <AnimatePresence>
                  {upcoming.map((a, i) => (
                    <AppointmentCard key={a.id} appt={a} viewer="patient" index={i} />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick actions */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t('patient.quickActions')}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2.5">
              {[
                { to: '/patient/book', icon: Search, label: t('patient.browseDoctors') },
                { to: '/patient/history', icon: History, label: t('patient.viewHistory') },
                { to: '/patient/favorites', icon: Heart, label: t('patient.viewFavorites') },
                { to: '/patient/profile', icon: UserRound, label: t('side.personalProfile') },
              ].map((a, i) => (
                <motion.div key={a.to} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <Link
                    to={a.to}
                    className="flex items-center gap-3 rounded-xl border bg-background/60 px-4 py-3 text-sm font-semibold transition-all hover:border-primary/40 hover:bg-primary/5"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <a.icon className="h-4 w-4" />
                    </span>
                    {a.label}
                  </Link>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-600 to-turquoise-600 p-5 text-white">
            <p className="text-sm font-bold">💡 {t('home.trust3')}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/85">{t('booking.cashNote')}</p>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   Patient · My appointments (cancel / reschedule / review)
   ══════════════════════════════════════════════════════════════════════════ */
export function PatientAppointments() {
  const { t, lang } = useI18n();
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const [items, setItems] = useState<AppointmentVM[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState<AppointmentVM | null>(null);
  const [rescheduleTarget, setRescheduleTarget] = useState<AppointmentVM | null>(null);
  const [reviewTarget, setReviewTarget] = useState<AppointmentVM | null>(null);

  const load = () => {
    setLoading(true);
    api
      .get<{ items: AppointmentVM[] }>(`/appointments/mine?filter=${tab}`)
      .then((r) => setItems(r.items))
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(load, [tab]);

  return (
    <PageTransition>
      <PageHeader title={t('patient.appointments')} description={t('patient.helloDesc')} />

      <div className="mb-5 inline-flex rounded-xl bg-muted p-1">
        {(['upcoming', 'past'] as const).map((k) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={cn(
              'relative rounded-lg px-4 py-2 text-sm font-semibold transition-colors',
              tab === k ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {tab === k && (
              <motion.span layoutId="appt-tab" className="absolute inset-0 -z-0 rounded-lg bg-card shadow-soft" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
            )}
            <span className="relative z-10">{t(k === 'upcoming' ? 'patient.upcomingTab' : 'patient.pastTab')}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon="calendar"
          title={tab === 'upcoming' ? t('patient.noUpcoming') : t('ui.emptyTitle')}
          description={tab === 'upcoming' ? t('patient.noUpcomingDesc') : t('patient.historyDesc')}
          action={
            <Link to="/patient/book">
              <Button size="sm">{t('patient.bookVisit')}</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {items.map((a, i) => {
              const isActive = ['pending', 'confirmed', 'reschedule_requested'].includes(a.status);
              const canReview = a.status === 'completed';
              return (
                <AppointmentCard
                  key={a.id}
                  appt={a}
                  viewer="patient"
                  index={i}
                  whatsappHref={WhatsAppLink(
                    { firstName: a.doctor?.firstName || '', lastName: a.doctor?.lastName || '', whatsapp: a.doctor?.whatsapp },
                    { startTime: a.startTime },
                  )}
                  actions={
                    <>
                      {tab === 'upcoming' && isActive && (
                        <>
                          <Button size="sm" variant="outline" onClick={() => setRescheduleTarget(a)}>
                            {t('patient.reschedule')}
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => setCancelTarget(a)}>
                            {t('common.cancel')}
                          </Button>
                        </>
                      )}
                      {canReview && <Button size="sm" variant="secondary" onClick={() => setReviewTarget(a)}>{t('profile.reviews')}</Button>}
                    </>
                  }
                />
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <CancelDialog target={cancelTarget} onClose={() => setCancelTarget(null)} onDone={load} />
      <RescheduleDialog target={rescheduleTarget} onClose={() => setRescheduleTarget(null)} onDone={load} />
      <ReviewDialog target={reviewTarget} onClose={() => setReviewTarget(null)} onDone={load} />
    </PageTransition>
  );
}

function CancelDialog({ target, onClose, onDone }: { target: AppointmentVM | null; onClose: () => void; onDone: () => void }) {
  const { t } = useI18n();
  const { toast } = useToast();
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);

  const confirm = async () => {
    setBusy(true);
    try {
      await api.post(`/appointments/${target!.id}/cancel`, { reason });
      toast({ variant: 'success', title: t('patient.cancelAppt') });
      onClose();
      setReason('');
      onDone();
    } catch (e) {
      toast({ variant: 'error', title: t('common.error'), description: e instanceof ApiError ? e.message : '' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={!!target} onOpenChange={(o) => !o && onClose()}>
      <DialogContent title={t('patient.cancelTitle')} description={t('patient.cancelDesc')}>
        <div>
          <Label>{t('patient.cancelReason')}</Label>
          <Textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3} placeholder="…" />
        </div>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={onClose}>
            {t('common.close')}
          </Button>
          <Button variant="destructive" loading={busy} onClick={confirm}>
            {t('patient.cancelAppt')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function RescheduleDialog({ target, onClose, onDone }: { target: AppointmentVM | null; onClose: () => void; onDone: () => void }) {
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const [date, setDate] = useState(nowDZ().date);
  const [slots, setSlots] = useState<{ startIso: string; start: string; end: string; available: boolean }[]>([]);
  const [slot, setSlot] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!target) return;
    setSlot(null);
    api
      .get<{ days: { date: string; slots: any[] }[] }>(`/doctors/${target.doctor!.id}/slots?days=30`)
      .then((r) => {
        const first = r.days.find((d) => d.slots.some((s) => s.available));
        if (first) setDate(first.date);
        const day = r.days.find((d) => d.date === (first?.date || date));
        setSlots(day?.slots || []);
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  useEffect(() => {
    if (!target) return;
    api
      .get<{ slots: any[] }>(`/doctors/${target.doctor!.id}/slots?date=${date}`)
      .then((r) => setSlots(r.slots))
      .catch(() => setSlots([]));
    setSlot(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  const submit = async () => {
    if (!slot) return;
    setBusy(true);
    try {
      await api.post(`/appointments/${target!.id}/reschedule`, { startTime: slot });
      toast({ variant: 'success', title: t('patient.reschedule'), description: t('patient.rescheduleDesc') });
      onClose();
      onDone();
    } catch (e) {
      toast({ variant: 'error', title: t('common.error'), description: e instanceof ApiError ? e.message : '' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={!!target} onOpenChange={(o) => !o && onClose()}>
      <DialogContent title={t('patient.rescheduleTitle')} description={t('patient.rescheduleDesc')} className="max-w-xl">
        <DateStrip days={upcomingDays(10)} selected={date} onSelect={setDate} />
        <div className="grid max-h-52 grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-4">
          {slots.filter((s) => s.available).length === 0 && (
            <p className="col-span-full rounded-lg bg-muted p-4 text-center text-sm text-muted-foreground">{t('booking.noSlotsDesc')}</p>
          )}
          {slots
            .filter((s) => s.available)
            .map((s) => (
              <button
                key={s.startIso}
                onClick={() => setSlot(s.startIso)}
                className={cn(
                  'focus-ring rounded-lg border py-2 text-sm font-semibold transition-all',
                  slot === s.startIso ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:border-primary/50',
                )}
              >
                {s.start}
              </button>
            ))}
        </div>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button disabled={!slot} loading={busy} onClick={submit}>
            {t('patient.rescheduleCta')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ReviewDialog({ target, onClose, onDone }: { target: AppointmentVM | null; onClose: () => void; onDone: () => void }) {
  const { t } = useI18n();
  const { toast } = useToast();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    try {
      await api.post(`/doctors/${target!.doctor!.id}/reviews`, { rating, comment });
      toast({ variant: 'success', title: t('profile.reviews') });
      onClose();
      setComment('');
      onDone();
    } catch (e) {
      toast({ variant: 'error', title: t('common.error'), description: e instanceof ApiError ? e.message : '' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={!!target} onOpenChange={(o) => !o && onClose()}>
      <DialogContent title={t('profile.patientReviews')}>
        <div className="flex justify-center gap-1.5 py-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} onClick={() => setRating(n)} aria-label={`${n} stars`} className="focus-ring rounded p-1">
              <Star
                className={cn('h-7 w-7 transition-all', n <= rating ? 'fill-warning text-warning scale-110' : 'text-muted-foreground/40')}
              />
            </button>
          ))}
        </div>
        <Textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} placeholder={t('booking.reasonPlaceholder')} />
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button loading={busy} onClick={submit}>
            {t('common.submit')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   Patient · History
   ══════════════════════════════════════════════════════════════════════════ */
export function PatientHistory() {
  const { t } = useI18n();
  const [items, setItems] = useState<AppointmentVM[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<{ items: AppointmentVM[] }>('/appointments/mine?filter=past')
      .then((r) => setItems(r.items))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const completed = items.filter((a) => a.status === 'completed').length;
  const cancelled = items.filter((a) => ['cancelled', 'rejected'].includes(a.status)).length;

  return (
    <PageTransition>
      <PageHeader title={t('patient.history')} description={t('patient.historyDesc')} />
      <div className="mb-5 grid grid-cols-2 gap-4 sm:max-w-md">
        <StatCard label={t('status.completed')} value={completed} icon={History} accent="success" />
        <StatCard label={t('status.cancelled')} value={cancelled} icon={X} accent="warning" delay={0.07} />
      </div>
      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState icon="calendar" title={t('ui.emptyTitle')} description={t('patient.historyDesc')} />
      ) : (
        <div className="space-y-3">
          {items.map((a, i) => (
            <AppointmentCard key={a.id} appt={a} viewer="patient" index={i} />
          ))}
        </div>
      )}
    </PageTransition>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   Patient · Favorites
   ══════════════════════════════════════════════════════════════════════════ */
export function PatientFavorites() {
  const { t } = useI18n();
  const { toast } = useToast();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .get<{ items: any[] }>('/me/favorites')
      .then((r) => setItems(r.items))
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const remove = async (id: number) => {
    try {
      await api.del(`/me/favorites/${id}`);
      setItems((xs) => xs.filter((x) => x.id !== id));
      toast({ variant: 'info', title: t('patient.favorites') });
    } catch {}
  };

  return (
    <PageTransition>
      <PageHeader title={t('patient.favorites')} description={t('patient.favoritesDesc')} />
      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-56" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon="heart"
          title={t('patient.emptyFavorites')}
          description={t('patient.emptyFavoritesDesc')}
          action={
            <Link to="/doctors">
              <Button size="sm">{t('patient.browseDoctors')}</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((d, i) => (
            <motion.div key={d.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="relative">
              <Link to={`/doctors/${d.id}`} className="card-hover block rounded-2xl border bg-card p-5 shadow-soft">
                <div className="flex items-start gap-3.5">
                  <AvatarUser first={d.firstName} last={d.lastName} size={50} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">Dr. {d.firstName} {d.lastName}</p>
                    <p className="truncate text-[13px] font-medium text-turquoise-700 dark:text-turquoise-300">{d.specialty}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{d.clinicName}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t pt-3 text-sm">
                  <span className="flex items-center gap-1 font-semibold">
                    <Star className="h-3.5 w-3.5 fill-warning text-warning" /> {Number(d.rating).toFixed(1)}
                  </span>
                  <span className="font-bold text-primary">{d.price?.toLocaleString('en-GB')} DA</span>
                </div>
              </Link>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  remove(d.id);
                }}
                aria-label="remove"
                className="focus-ring absolute end-3 top-3 rounded-full p-2 text-destructive hover:bg-destructive/10"
              >
                <Heart className="h-4.5 w-4.5" size={18} fill="currentColor" />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </PageTransition>
  );
}
