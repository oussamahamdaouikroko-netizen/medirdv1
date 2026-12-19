import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarOff, Check, Clock, CreditCard, Plus, Trash2, Wallet } from 'lucide-react';
import { useI18n } from '@/i18n';
import { api, ApiError } from '@/lib/api';
import { useToast } from '@/lib/toast';
import { PageTransition, EmptyState } from '@/components/shared';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label, PageHeader, Skeleton, Badge } from '@/components/ui/primitives';
import { Switch } from '@/components/ui/overlays';
import { TrendAreaChart } from '@/components/charts';
import { formatDZD, nowDZ, cn } from '@/lib/utils';

interface WorkingDay {
  weekday: number;
  start: string;
  end: string;
  slotMinutes: number;
  off: boolean;
}
interface TimeOff {
  id: number;
  date: string;
  reason: string;
}
const weekdayKeys = ['doctor.sunday', 'doctor.monday', 'doctor.tuesday', 'doctor.wednesday', 'doctor.thursday', 'doctor.friday', 'doctor.saturday'];
const DEFAULT_HOURS: WorkingDay[] = Array.from({ length: 7 }, (_, weekday) => ({ weekday, start: '09:00', end: '17:00', slotMinutes: 30, off: weekday === 5 }));

/* ══════════════════════════════════════════════════════════════════════════
   Doctor · Availability & time off
   ══════════════════════════════════════════════════════════════════════════ */
export function DoctorAvailability() {
  const { t } = useI18n();
  const { toast } = useToast();
  const [hours, setHours] = useState<WorkingDay[]>(DEFAULT_HOURS);
  const [timeOff, setTimeOff] = useState<TimeOff[]>([]);
  const [acceptsCash, setAcceptsCash] = useState(true);
  const [acceptsBaridiMob, setAcceptsBaridiMob] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [date, setDate] = useState('');
  const [reason, setReason] = useState('');

  const load = () => {
    setLoading(true);
    api.get<any>('/doctor/availability').then((r) => {
      const mapped = DEFAULT_HOURS.map((d) => {
        const h = r.hours.find((x: any) => x.weekday === d.weekday);
        return h ? { weekday: h.weekday, start: h.start, end: h.end, slotMinutes: h.slotMinutes, off: false } : { ...d, off: true };
      });
      setHours(mapped);
      setTimeOff(r.timeOff);
      setAcceptsCash(r.acceptsCash);
      setAcceptsBaridiMob(r.acceptsBaridiMob);
    }).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const update = (weekday: number, patch: Partial<WorkingDay>) => setHours((old) => old.map((d) => d.weekday === weekday ? { ...d, ...patch } : d));

  const save = async () => {
    setSaving(true);
    try {
      await api.put('/doctor/availability', {
        hours: hours.map((h) => ({ ...h, off: h.off })),
        acceptsCash,
        acceptsBaridiMob,
      });
      toast({ variant: 'success', title: t('doctor.hoursSaved') });
      load();
    } catch (e) {
      toast({ variant: 'error', title: t('common.error'), description: e instanceof ApiError ? e.message : '' });
    } finally {
      setSaving(false);
    }
  };

  const addOff = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/doctor/time-off', { date, reason: reason.trim() });
      setDate('');
      setReason('');
      toast({ variant: 'success', title: t('doctor.timeOffAdded') });
      load();
    } catch (err) {
      toast({ variant: 'error', title: t('common.error'), description: err instanceof ApiError ? err.message : '' });
    }
  };

  const removeOff = async (id: number) => {
    try {
      await api.del(`/doctor/time-off/${id}`);
      setTimeOff((xs) => xs.filter((x) => x.id !== id));
    } catch (e) {
      toast({ variant: 'error', title: t('common.error'), description: e instanceof ApiError ? e.message : '' });
    }
  };

  return (
    <PageTransition>
      <PageHeader title={t('doctor.availability')} description={t('doctor.availabilitySubtitle')} />
      {loading ? <Skeleton className="h-[520px]" /> : (
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" />{t('doctor.workingHours')}</CardTitle>
              <Badge variant="secondary">Africa/Algiers</Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {hours.map((h, i) => (
                  <motion.div key={h.weekday} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.025 }} className="grid items-center gap-3 rounded-xl border p-3 sm:grid-cols-[140px_90px_1fr_1fr_140px]">
                    <p className="text-sm font-semibold">{t(weekdayKeys[h.weekday])}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground"><Switch checked={!h.off} onCheckedChange={(v) => update(h.weekday, { off: !v })} /><span>{h.off ? t('doctor.closed') : t('doctor.open')}</span></div>
                    <Input type="time" value={h.start} disabled={h.off} onChange={(e) => update(h.weekday, { start: e.target.value })} aria-label="Start time" />
                    <Input type="time" value={h.end} disabled={h.off} onChange={(e) => update(h.weekday, { end: e.target.value })} aria-label="End time" />
                    <div className="flex items-center gap-2">
                      <Input type="number" min={10} max={120} step={5} value={h.slotMinutes} disabled={h.off} onChange={(e) => update(h.weekday, { slotMinutes: Number(e.target.value) })} />
                      <span className="shrink-0 text-[11px] text-muted-foreground">{t('doctor.minutes')}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-xl bg-muted/40 p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-bold">{t('doctor.paymentsAccepted')}</p>
                  <p className="text-xs text-muted-foreground">{t('booking.cashNote')}</p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center gap-2 text-sm"><Switch checked={acceptsCash} onCheckedChange={setAcceptsCash} /> {t('booking.cash')}</label>
                  <label className="flex items-center gap-2 text-sm"><Switch checked={acceptsBaridiMob} onCheckedChange={setAcceptsBaridiMob} /> BaridiMob</label>
                </div>
              </div>
              <Button className="mt-5" onClick={save} loading={saving}><Check className="h-4 w-4" />{t('doctor.saveHours')}</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><CalendarOff className="h-4 w-4 text-primary" />{t('doctor.timeOff')}</CardTitle><p className="text-sm text-muted-foreground">{t('doctor.timeOffDesc')}</p></CardHeader>
            <CardContent className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
              <form onSubmit={addOff} className="space-y-3 rounded-xl border bg-background/50 p-4">
                <div><Label>{t('common.date')}</Label><Input type="date" value={date} min={nowDZ().date} onChange={(e) => setDate(e.target.value)} required /></div>
                <div><Label>{t('doctor.reason')}</Label><Input value={reason} onChange={(e) => setReason(e.target.value)} maxLength={200} placeholder={t('doctor.leaveReason')} /></div>
                <Button type="submit" disabled={!date}><Plus className="h-4 w-4" />{t('doctor.addTimeOff')}</Button>
              </form>
              {timeOff.length === 0 ? <EmptyState icon="calendar" title={t('doctor.noTimeOff')} /> : (
                <div className="space-y-2">
                  {timeOff.map((x) => <div key={x.id} className="flex items-center justify-between gap-3 rounded-xl border p-3"><div><p className="font-semibold">{x.date}</p><p className="text-xs text-muted-foreground">{x.reason || '—'}</p></div><Button size="icon" variant="ghost" onClick={() => removeOff(x.id)} aria-label={t('common.delete')}><Trash2 className="h-4 w-4 text-destructive" /></Button></div>)}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </PageTransition>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   Doctor · Revenue
   ══════════════════════════════════════════════════════════════════════════ */
interface RevenuePayload {
  series: { month: string; revenue: number; count: number }[];
  byMethod: { method: string; count: number; total: number }[];
  pendingPayments: number;
  currency: string;
}

export function DoctorRevenue() {
  const { t, lang } = useI18n();
  const [data, setData] = useState<RevenuePayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<RevenuePayload>('/doctor/revenue?months=6').then(setData).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const totalRevenue = data?.series.reduce((sum, item) => sum + item.revenue, 0) || 0;
  const completed = data?.series.reduce((sum, item) => sum + item.count, 0) || 0;
  const chartData = useMemo(() => (data?.series || []).map((x) => {
    const [year, month] = x.month.split('-').map(Number);
    return { ...x, label: new Intl.DateTimeFormat(lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-FR' : 'en-GB', { month: 'short', year: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(year, month - 1, 1))) };
  }), [data, lang]);

  return (
    <PageTransition>
      <PageHeader title={t('doctor.revenue')} description={t('doctor.revenueSubtitle')} />
      {loading ? <Skeleton className="h-[460px]" /> : !data ? <EmptyState icon="calendar" title={t('common.error')} /> : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <SummaryCard icon={Wallet} title={t('doctor.totalRevenue')} value={formatDZD(totalRevenue, lang)} accent="primary" />
            <SummaryCard icon={Check} title={t('doctor.completedVisits')} value={completed.toLocaleString()} accent="success" />
            <SummaryCard icon={CreditCard} title={t('doctor.unpaidCount')} value={data.pendingPayments.toLocaleString()} accent="warning" />
          </div>
          <div className="mt-6 grid gap-6 xl:grid-cols-[1.7fr_1fr]">
            <Card><CardHeader><CardTitle>{t('doctor.totalRevenue')}</CardTitle></CardHeader><CardContent>{data.series.some((x) => x.revenue > 0) ? <TrendAreaChart data={chartData} xKey="label" yKey="revenue" money /> : <div className="flex h-[240px] items-center justify-center text-sm text-muted-foreground">{t('doctor.noRevenue')}</div>}</CardContent></Card>
            <Card><CardHeader><CardTitle>{t('doctor.revenueByMethod')}</CardTitle></CardHeader><CardContent className="space-y-3">{data.byMethod.length === 0 ? <p className="py-12 text-center text-sm text-muted-foreground">{t('doctor.noRevenue')}</p> : data.byMethod.map((m) => <div key={m.method} className="flex items-center justify-between rounded-xl border p-4"><div><p className="font-semibold capitalize">{m.method === 'baridimob' ? 'BaridiMob' : m.method}</p><p className="text-xs text-muted-foreground">{m.count} {t('doctor.completedVisits').toLowerCase()}</p></div><p className="font-bold text-primary">{formatDZD(m.total, lang)}</p></div>)}</CardContent></Card>
          </div>
          <p className="mt-4 rounded-xl border border-warning/30 bg-warning/8 px-4 py-3 text-xs leading-relaxed text-muted-foreground">{t('booking.cashNote')}</p>
        </>
      )}
    </PageTransition>
  );
}

function SummaryCard({ icon: Icon, title, value, accent }: { icon: any; title: string; value: string; accent: 'primary' | 'success' | 'warning' }) {
  return <Card><CardContent className="flex items-center gap-4 p-5"><span className={cn('flex h-11 w-11 items-center justify-center rounded-xl', accent === 'primary' ? 'bg-primary/10 text-primary' : accent === 'success' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning')}><Icon size={19} /></span><div className="min-w-0"><p className="text-xs font-semibold text-muted-foreground">{title}</p><p className="mt-1 truncate text-xl font-extrabold">{value}</p></div></CardContent></Card>;
}
