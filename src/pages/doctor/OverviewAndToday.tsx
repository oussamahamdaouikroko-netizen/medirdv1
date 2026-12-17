import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  Clock,
  ShieldAlert,
  UserRound,
  Users,
  Wallet,
  XCircle,
  ChevronRight,
} from 'lucide-react';
import { useI18n } from '@/i18n';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/lib/toast';
import { PageTransition, StatCard, EmptyState, StatusBadge, AvatarUser } from '@/components/shared';
import { AppointmentCard, AppointmentVM } from '@/components/AppointmentCard';
import { LoadBarChart } from '@/components/charts';
import { Button, Card, CardContent, CardHeader, CardTitle, PageHeader, Badge, Skeleton, Input, Label } from '@/components/ui/primitives';
import { Dialog, DialogContent, ConfirmDialog } from '@/components/ui/overlays';
import { cn, formatDate, formatDateTime, nowDZ } from '@/lib/utils';

interface DoctorStats {
  todayCount: number;
  pendingCount: number;
  upcomingCount: number;
  patientsCount: number;
  monthRevenue: number;
  monthCompleted: number;
  completedTotal: number;
  load: { date: string; count: number }[];
  upcoming: AppointmentVM[];
}

export const useDoctorStatusAction = (onDone: () => void) => {
  const { t } = useI18n();
  const { toast } = useToast();
  const [busyId, setBusyId] = useState<number | null>(null);

  const setStatus = async (id: number, status: string) => {
    setBusyId(id);
    try {
      await api.patch(`/doctor/appointments/${id}/status`, { status });
      toast({ variant: status === 'rejected' ? 'info' : 'success', title: t(`status.${status}`) });
      onDone();
    } catch (e) {
      toast({ variant: 'error', title: t('common.error'), description: e instanceof ApiError ? e.message : '' });
    } finally {
      setBusyId(null);
    }
  };
  const rescheduleAction = async (id: number, action: 'approve' | 'decline') => {
    setBusyId(id);
    try {
      await api.patch(`/doctor/appointments/${id}/reschedule`, { action });
      toast({ variant: action === 'approve' ? 'success' : 'info', title: t(action === 'approve' ? 'doctor.approveReschedule' : 'doctor.declineReschedule') });
      onDone();
    } catch (e) {
      toast({ variant: 'error', title: t('common.error'), description: e instanceof ApiError ? e.message : '' });
    } finally {
      setBusyId(null);
    }
  };
  return { setStatus, rescheduleAction, busyId };
};

export function DoctorRequestActions({
  appt,
  setStatus,
  rescheduleAction,
  busyId,
}: {
  appt: AppointmentVM;
  setStatus: (id: number, s: string) => Promise<void>;
  rescheduleAction: (id: number, a: 'approve' | 'decline') => Promise<void>;
  busyId: number | null;
}) {
  const { t } = useI18n();
  const busy = busyId === appt.id;
  if (appt.status === 'reschedule_requested') {
    return (
      <>
        <Button size="sm" disabled={busy} onClick={() => rescheduleAction(appt.id, 'approve')}>
          <CheckCircle2 className="h-3.5 w-3.5" /> {t('doctor.approveReschedule')}
        </Button>
        <Button size="sm" variant="outline" disabled={busy} onClick={() => rescheduleAction(appt.id, 'decline')}>
          {t('doctor.declineReschedule')}
        </Button>
      </>
    );
  }
  if (appt.status === 'pending') {
    return (
      <>
        <Button size="sm" disabled={busy} onClick={() => setStatus(appt.id, 'confirmed')}>
          <CheckCircle2 className="h-3.5 w-3.5" /> {t('doctor.accept')}
        </Button>
        <Button size="sm" variant="destructive" disabled={busy} onClick={() => setStatus(appt.id, 'rejected')}>
          <XCircle className="h-3.5 w-3.5" /> {t('doctor.decline')}
        </Button>
      </>
    );
  }
  if (appt.status === 'confirmed') {
    return (
      <>
        <Button size="sm" variant="success" disabled={busy} onClick={() => setStatus(appt.id, 'completed')}>
          <CheckCircle2 className="h-3.5 w-3.5" /> {t('doctor.markCompleted')}
        </Button>
        <Button size="sm" variant="outline" disabled={busy} onClick={() => setStatus(appt.id, 'cancelled')}>
          {t('doctor.cancelAppt')}
        </Button>
      </>
    );
  }
  return null;
}

/* ══════════════════════════════════════════════════════════════════════════
   Doctor · Overview
   ══════════════════════════════════════════════════════════════════════════ */
export function DoctorOverview() {
  const { t, lang } = useI18n();
  const { user, doctor } = useAuth();
  const [stats, setStats] = useState<DoctorStats | null>(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .get<DoctorStats>('/doctor/stats')
      .then(setStats)
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const { setStatus, rescheduleAction, busyId } = useDoctorStatusAction(load);
  const pending = stats?.upcoming.filter((a) => ['pending', 'reschedule_requested'].includes(a.status)) || [];
  const next = stats?.upcoming.find((a) => a.status === 'confirmed' || a.status === 'pending');

  return (
    <PageTransition>
      <PageHeader
        title={t('doctor.welcome', { name: user?.firstName || '' })}
        description={t('doctor.welcomeDesc')}
        actions={
          <>
            <Link to="/doctor/calendar">
              <Button variant="outline">
                <CalendarDays className="h-4 w-4" /> {t('doctor.viewCalendar')}
              </Button>
            </Link>
            <Link to="/doctor/today">
              <Button>
                <CalendarCheck className="h-4 w-4" /> {t('common.today')}
              </Button>
            </Link>
          </>
        }
      />

      {/* Verification banner */}
      {doctor && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            'mb-6 flex items-start gap-3 rounded-xl border p-4 text-sm',
            doctor.verified ? 'border-success/30 bg-success/8' : 'border-warning/40 bg-warning/10',
          )}
        >
          {doctor.verified ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
          ) : (
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
          )}
          <div>
            <p className={cn('font-bold', doctor.verified ? 'text-success' : 'text-warning')}>
              {t(doctor.verified ? 'doctor.verifiedBanner' : 'doctor.notVerifiedBanner')}
            </p>
            {!doctor.verified && <p className="mt-0.5 text-muted-foreground">{t('doctor.verificationPendingDesc')}</p>}
          </div>
        </motion.div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t('doctor.statToday')} value={loading ? '…' : stats?.todayCount ?? 0} icon={CalendarCheck} accent="primary" delay={0} />
        <StatCard
          label={t('doctor.statPending')}
          value={loading ? '…' : stats?.pendingCount ?? 0}
          icon={Clock}
          accent="warning"
          delay={0.07}
          sub={stats?.pendingCount ? <span className="font-bold text-warning">{t('doctor.pendingReview')}</span> : undefined}
        />
        <StatCard label={t('doctor.statPatients')} value={loading ? '…' : stats?.patientsCount ?? 0} icon={Users} accent="turquoise" delay={0.14} />
        <StatCard
          label={t('doctor.statRevenue')}
          value={loading ? '…' : (stats?.monthRevenue ?? 0).toLocaleString('en-GB')}
          icon={Wallet}
          accent="success"
          delay={0.21}
          sub={lang === 'ar' ? 'دج' : 'DA'}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <div className="space-y-6">
          {/* Week load chart */}
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle>{t('doctor.weekLoad')}</CardTitle>
              <Badge variant="secondary">{t('common.week')}</Badge>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-[240px] w-full" />
              ) : (
                <LoadBarChart
                  data={(stats?.load || []).map((d) => ({
                    day: formatDate(d.date, lang, { weekday: 'short', day: undefined, month: undefined, year: undefined }),
                    count: d.count,
                  }))}
                  xKey="day"
                  yKey="count"
                />
              )}
            </CardContent>
          </Card>

          {/* Pending requests */}
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle>{t('doctor.pendingReview')}</CardTitle>
              <Link to="/doctor/appointments" className="text-xs font-bold text-primary hover:underline">
                {t('common.viewAll')}
              </Link>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-24" />
              ) : pending.length === 0 ? (
                <EmptyState icon="inbox" title={t('ui.emptyTitle')} description={t('doctor.noUpcomingDesc')} />
              ) : (
                <div className="space-y-3">
                  <AnimatePresence>
                    {pending.slice(0, 4).map((a, i) => (
                      <AppointmentCard key={a.id} appt={a} viewer="doctor" index={i} actions={<DoctorRequestActions appt={a} setStatus={setStatus} rescheduleAction={rescheduleAction} busyId={busyId} />} />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Next appointment spotlight */}
          <Card className="overflow-hidden">
            <div className="bg-gradient-to-br from-brand-600 to-turquoise-600 p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-white/75">{t('doctor.upcomingTitle')}</p>
              {next ? (
                <div className="mt-3">
                  <p className="text-lg font-extrabold">{formatDateTime(next.startTime, lang)}</p>
                  <p className="mt-1 text-sm text-white/90">
                    {t('ui.withDoctor', { name: `${next.patient?.firstName} ${next.patient?.lastName}` })}
                  </p>
                  <Badge className="mt-3 bg-white/20 text-white">{t(`status.${next.status}`)}</Badge>
                </div>
              ) : (
                <p className="mt-3 text-sm text-white/85">{t('doctor.noUpcoming')}</p>
              )}
            </div>
            <CardContent className="p-4">
              <Link to="/doctor/appointments" className="flex items-center justify-between rounded-lg px-2 py-2 text-sm font-semibold text-primary hover:bg-primary/5">
                {t('side.appointmentManagement')} <ChevronRight className="h-4 w-4 rtl:-scale-x-100" />
              </Link>
            </CardContent>
          </Card>

          {/* Recent upcoming */}
          <Card>
            <CardHeader>
              <CardTitle>{t('doctor.upcomingTitle')}</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  <Skeleton className="h-16" />
                  <Skeleton className="h-16" />
                </div>
              ) : (stats?.upcoming.length ?? 0) === 0 ? (
                <EmptyState icon="calendar" title={t('doctor.noUpcoming')} description={t('doctor.noUpcomingDesc')} />
              ) : (
                <ul className="space-y-2.5">
                  {stats!.upcoming.slice(0, 5).map((a) => (
                    <li key={a.id} className="flex items-center gap-3 rounded-xl border bg-background/50 p-3">
                      <AvatarUser first={a.patient?.firstName} last={a.patient?.lastName} size={36} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold">{a.patient?.firstName} {a.patient?.lastName}</p>
                        <p className="truncate text-xs text-muted-foreground">{formatDateTime(a.startTime, lang)}</p>
                      </div>
                      <StatusBadge status={a.status} label={t(`status.${a.status}`)} />
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   Doctor · Today's appointments
   ══════════════════════════════════════════════════════════════════════════ */
export function DoctorToday() {
  const { t, lang } = useI18n();
  const [items, setItems] = useState<AppointmentVM[]>([]);
  const [loading, setLoading] = useState(true);
  const today = nowDZ().date;

  const load = () => {
    setLoading(true);
    api
      .get<{ items: AppointmentVM[] }>(`/doctor/appointments?from=${today}&to=${today}`)
      .then((r) => setItems(r.items))
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const { setStatus, rescheduleAction, busyId } = useDoctorStatusAction(load);
  const pending = items.filter((a) => ['pending', 'reschedule_requested'].includes(a.status)).length;

  return (
    <PageTransition>
      <PageHeader
        title={t('doctor.todayTitle')}
        description={t('doctor.todaySubtitle', { date: formatDate(today, lang, { weekday: 'long' }) })}
        actions={pending > 0 ? <Badge variant="warning">{t('ui.unread', { count: pending })}</Badge> : undefined}
      />

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState icon="calendar" title={t('doctor.noToday')} description={t('doctor.noTodayDesc')} action={
          <Link to="/doctor/appointments"><Button variant="outline" size="sm">{t('side.appointmentManagement')}</Button></Link>
        } />
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {items.map((a, i) => (
              <AppointmentCard
                key={a.id}
                appt={a}
                viewer="doctor"
                index={i}
                whatsappHref={patientWhatsAppLink(a, lang)}
                actions={<DoctorRequestActions appt={a} setStatus={setStatus} rescheduleAction={rescheduleAction} busyId={busyId} />}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </PageTransition>
  );
}


function patientWhatsAppLink(appt: AppointmentVM, lang: string) {
  const raw = appt.patient?.phone;
  if (!raw) return undefined;
  let number = raw.replace(/\D/g, '').replace(/^00/, '');
  if (number.startsWith('0')) number = `213${number.slice(1)}`;
  if (!number.startsWith('213')) number = `213${number}`;
  const patientName = appt.patient?.firstName || '';
  const date = appt.startTime.replace('T', ' ');
  const message = lang === 'ar'
    ? `مرحبًا ${patientName}، تذكير بموعدك لدى ميديردف بتاريخ ${date}.`
    : lang === 'en'
      ? `Hello ${patientName}, a reminder about your Medirdv appointment on ${date}.`
      : `Bonjour ${patientName}, rappel de votre rendez-vous Medirdv le ${date}.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
