import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  Phone,
  Search,
  UserRound,
  Users,
} from 'lucide-react';
import { useI18n } from '@/i18n';
import { api } from '@/lib/api';
import { useToast } from '@/lib/toast';
import { PageTransition, EmptyState, AvatarUser, StatusBadge } from '@/components/shared';
import { AppointmentCard, AppointmentVM } from '@/components/AppointmentCard';
import { Calendar } from '@/components/Calendar';
import { DoctorRequestActions, useDoctorStatusAction } from './OverviewAndToday';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label, PageHeader, Skeleton, Badge } from '@/components/ui/primitives';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/overlays';
import { cn, formatDate, formatDateTime, nowDZ } from '@/lib/utils';

const STATUSES = ['all', 'pending', 'confirmed', 'reschedule_requested', 'completed', 'cancelled', 'rejected'];

/* ══════════════════════════════════════════════════════════════════════════
   Doctor · Appointment management
   ══════════════════════════════════════════════════════════════════════════ */
export function DoctorAppointments() {
  const { t, lang } = useI18n();
  const [items, setItems] = useState<AppointmentVM[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('all');
  const [query, setQuery] = useState('');
  const [date, setDate] = useState('');

  const load = () => {
    setLoading(true);
    const params = new URLSearchParams({ from: date || nowDZ().date, status });
    if (date) params.set('to', date);
    api
      .get<{ items: AppointmentVM[] }>(`/doctor/appointments?${params}`)
      .then((r) => setItems(r.items))
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(load, [status, date]);
  const actions = useDoctorStatusAction(load);
  const filtered = items.filter((a) => {
    const patientName = `${a.patient?.firstName || ''} ${a.patient?.lastName || ''}`.toLowerCase();
    return !query || patientName.includes(query.toLowerCase()) || String(a.patient?.phone || '').includes(query);
  });

  return (
    <PageTransition>
      <PageHeader title={t('doctor.appointmentMgmt')} description={t('doctor.apptsSubtitle')} />
      <div className="mb-5 grid gap-3 rounded-2xl border bg-card p-4 shadow-soft sm:grid-cols-[1fr_190px_180px]">
        <div className="relative">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="ps-9" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('doctor.searchPatient')} />
        </div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            {STATUSES.map((s) => <SelectItem key={s} value={s}>{s === 'all' ? t('common.all') : t(`status.${s}`)}</SelectItem>)}
          </SelectContent>
        </Select>
        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={nowDZ().date} />
      </div>

      {loading ? (
        <div className="space-y-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-24" />)}</div>
      ) : filtered.length === 0 ? (
        <EmptyState icon="calendar" title={t('doctor.noUpcoming')} description={t('doctor.noUpcomingDesc')} />
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {filtered.map((a, i) => (
              <AppointmentCard key={a.id} appt={a} viewer="doctor" index={i} actions={
                <DoctorRequestActions appt={a} setStatus={actions.setStatus} rescheduleAction={actions.rescheduleAction} busyId={actions.busyId} />
              } />
            ))}
          </AnimatePresence>
        </div>
      )}
    </PageTransition>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   Doctor · Calendar
   ══════════════════════════════════════════════════════════════════════════ */
export function DoctorCalendar() {
  const { t, lang } = useI18n();
  const today = nowDZ().date;
  const [selected, setSelected] = useState(today);
  const [items, setItems] = useState<AppointmentVM[]>([]);
  const [loading, setLoading] = useState(true);
  const [windowItems, setWindowItems] = useState<AppointmentVM[]>([]);

  const loadSelected = () => {
    setLoading(true);
    api
      .get<{ items: AppointmentVM[] }>(`/doctor/appointments?from=${selected}&to=${selected}`)
      .then((r) => setItems(r.items))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  };
  useEffect(loadSelected, [selected]);

  // Load a wider upcoming window once so date cells can show appointment markers.
  useEffect(() => {
    const to = new Date(Date.parse(today + 'T00:00:00Z') + 90 * 86400000).toISOString().slice(0, 10);
    api.get<{ items: AppointmentVM[] }>(`/doctor/appointments?from=${today}&to=${to}`).then((r) => setWindowItems(r.items)).catch(() => {});
  }, [today]);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const a of windowItems) map[a.startTime.slice(0, 10)] = (map[a.startTime.slice(0, 10)] || 0) + 1;
    return map;
  }, [windowItems]);

  return (
    <PageTransition>
      <PageHeader title={t('doctor.calendarTitle')} description={t('doctor.calendarSubtitle')} />
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <Card>
          <CardContent className="p-5">
            <Calendar
              selected={selected}
              onSelect={setSelected}
              minDate={today}
              dayStatus={(d) => counts[d] ? 'available' : undefined}
            />
            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-success" /> {t('doctor.calendarHasAppointments')}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>{t('doctor.appointmentsOn', { date: formatDate(selected, lang, { weekday: 'long', day: 'numeric', month: 'long' }) })}</CardTitle>
            <Badge variant="secondary">{items.length}</Badge>
          </CardHeader>
          <CardContent>
            {loading ? <Skeleton className="h-24" /> : items.length === 0 ? (
              <EmptyState icon="calendar" title={t('doctor.noAppointmentsDay')} description={t('doctor.noTodayDesc')} />
            ) : (
              <div className="space-y-3">
                {items.map((a, i) => <AppointmentCard key={a.id} appt={a} viewer="doctor" index={i} />)}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   Doctor · Patients directory
   ══════════════════════════════════════════════════════════════════════════ */
interface PatientListItem {
  id: number;
  firstName: string;
  lastName: string;
  phone?: string;
  wilaya?: string;
  commune?: string;
  visits: number;
  completed: number;
  lastVisit?: string;
}

export function DoctorPatients() {
  const { t, lang } = useI18n();
  const [items, setItems] = useState<PatientListItem[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<{ items: PatientListItem[] }>('/doctor/patients').then((r) => setItems(r.items)).catch(() => {}).finally(() => setLoading(false));
  }, []);
  const filtered = items.filter((p) => `${p.firstName} ${p.lastName} ${p.phone || ''} ${p.wilaya || ''}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <PageTransition>
      <PageHeader title={t('doctor.patients')} description={t('doctor.patientsSubtitle')} />
      <div className="mb-5 max-w-xl">
        <div className="relative">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="ps-9" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('doctor.searchPatient')} />
        </div>
      </div>
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-48" />)}</div>
      ) : filtered.length === 0 ? (
        <EmptyState icon="doctor" title={t('doctor.noPatients')} description={t('doctor.noPatientsDesc')} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.4) }}>
              <Link to={`/doctor/patients/${p.id}`} className="card-hover block rounded-2xl border bg-card p-5 shadow-soft">
                <div className="flex items-center gap-3">
                  <AvatarUser first={p.firstName} last={p.lastName} size={48} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{p.firstName} {p.lastName}</p>
                    <p className="truncate text-xs text-muted-foreground">{p.phone || '—'}</p>
                  </div>
                  <ChevronLink />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 border-t pt-3">
                  <div className="rounded-lg bg-muted/50 p-2.5">
                    <p className="text-[10px] font-bold uppercase text-muted-foreground">{t('doctor.visits')}</p>
                    <p className="mt-1 text-lg font-extrabold">{p.visits}</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-2.5">
                    <p className="text-[10px] font-bold uppercase text-muted-foreground">{t('doctor.lastVisit')}</p>
                    <p className="mt-1 truncate text-xs font-bold">{p.lastVisit ? formatDate(p.lastVisit.slice(0, 10), lang) : '—'}</p>
                  </div>
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{p.commune ? `${p.commune}, ` : ''}{p.wilaya || '—'}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </PageTransition>
  );
}

function ChevronLink() {
  return <span className="text-primary" aria-hidden><CalendarRange size={16} /></span>;
}

/* ══════════════════════════════════════════════════════════════════════════
   Doctor · Patient profile (backend only returns patients with own visits)
   ══════════════════════════════════════════════════════════════════════════ */
export function DoctorPatientProfile() {
  const { id } = useParams();
  const { t, lang } = useI18n();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get<any>(`/doctor/patients/${id}`).then(setData).catch(() => setError(true)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <PageTransition><Skeleton className="h-72" /></PageTransition>;
  if (error || !data) return <PageTransition><EmptyState icon="doctor" title={t('common.error')} description={t('doctor.patientProfileError')} action={<Link to="/doctor/patients"><Button variant="outline">{t('common.back')}</Button></Link>} /></PageTransition>;
  const p = data.patient;

  return (
    <PageTransition>
      <PageHeader title={t('doctor.patientProfile')} description={`${p.firstName} ${p.lastName}`} actions={<Link to="/doctor/patients"><Button variant="outline">{t('common.back')}</Button></Link>} />
      <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <Card className="h-fit">
          <CardContent className="flex flex-col items-center p-6 text-center">
            <AvatarUser first={p.firstName} last={p.lastName} size={80} ring />
            <h2 className="mt-4 text-lg font-bold">{p.firstName} {p.lastName}</h2>
            <p className="mt-1 text-xs text-muted-foreground">{t('doctor.patientSince', { date: formatDate(p.since?.slice(0, 10), lang) })}</p>
            <div className="mt-5 w-full space-y-2 text-left">
              {p.phone && <a href={`tel:${p.phone}`} className="flex items-center gap-2 rounded-lg border p-3 text-sm hover:border-primary/40"><Phone className="h-4 w-4 text-primary" /> {p.phone}</a>}
              {(p.wilaya || p.commune) && <div className="flex items-center gap-2 rounded-lg border p-3 text-sm"><MapPin className="h-4 w-4 text-primary" />{p.commune ? `${p.commune}, ` : ''}{p.wilaya}</div>}
              <div className="flex items-center gap-2 rounded-lg border p-3 text-sm"><Users className="h-4 w-4 text-primary" />{t('doctor.visitsWithYou', { count: data.appointments.length })}</div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" />{t('doctor.patientHistory')}</CardTitle></CardHeader>
            <CardContent>
              {data.appointments.length === 0 ? <EmptyState icon="calendar" title={t('ui.emptyTitle')} /> : (
                <div className="space-y-3">{data.appointments.map((a: AppointmentVM, i: number) => <AppointmentCard key={a.id} appt={a} viewer="doctor" index={i} />)}</div>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><FileText className="h-4 w-4 text-primary" />{t('profile.patientReviews')}</CardTitle></CardHeader>
            <CardContent>
              {data.reviews.length === 0 ? <p className="text-sm text-muted-foreground">{t('profile.noReviews')}</p> : (
                <ul className="space-y-3">{data.reviews.map((r: any, i: number) => <li key={i} className="rounded-xl border p-4"><p className="font-bold text-warning">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</p><p className="mt-2 text-sm">{r.comment || '—'}</p><p className="mt-2 text-[11px] text-muted-foreground">{formatDate(r.created_at?.slice(0,10), lang)}</p></li>)}</ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
