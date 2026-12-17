import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, CalendarCheck, CircleDollarSign, Clock3, Stethoscope, Users, UserRoundCheck } from 'lucide-react';
import { useI18n } from '@/i18n';
import { api } from '@/lib/api';
import { PageTransition, StatCard, EmptyState, StatusBadge } from '@/components/shared';
import { TrendAreaChart, RevenueLineChart, SpecialtyPieChart, StatusDonut, LoadBarChart } from '@/components/charts';
import { Button, Card, CardContent, CardHeader, CardTitle, Badge, PageHeader, Skeleton } from '@/components/ui/primitives';
import { formatDZD, formatDateTime } from '@/lib/utils';

interface AdminStats {
  patients: number;
  doctors: number;
  verified: number;
  pending: number;
  appointmentsToday: number;
  appointmentsTotal: number;
  revenueMonth: number;
  trend: { date: string; count: number }[];
  specialtyMix: { specialty: string; count: number }[];
  recent: { id: number; startTime: string; status: string; patientName: string; doctorName: string; specialty: string }[];
}

export function AdminOverview() {
  const { t, lang } = useI18n();
  const [data, setData] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get<AdminStats>('/admin/stats').then(setData).catch(() => {}).finally(() => setLoading(false)); }, []);

  const trend = useMemo(() => (data?.trend || []).map((x) => ({ ...x, label: x.date.slice(5).replace('-', '/') })), [data]);
  if (loading) return <PageTransition><Skeleton className="mb-6 h-16" /><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0,1,2,3].map((i)=><Skeleton key={i} className="h-28" />)}</div><Skeleton className="mt-6 h-72" /></PageTransition>;
  if (!data) return <PageTransition><EmptyState icon="doctor" title={t('ui.errorTitle')} description={t('ui.errorDesc')} /></PageTransition>;

  return (
    <PageTransition>
      <PageHeader title={t('admin.overview')} description={t('admin.bookingTrendSub')} actions={
        data.pending > 0 ? <Link to="/admin/verification"><Button variant="outline"><Clock3 className="h-4 w-4" />{t('admin.pending')}: {data.pending}</Button></Link> : undefined
      } />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t('admin.statPatients')} value={data.patients} icon={Users} accent="primary" />
        <StatCard label={t('admin.statDoctors')} value={data.doctors} icon={Stethoscope} accent="turquoise" delay={0.06} />
        <StatCard label={t('admin.statToday')} value={data.appointmentsToday} icon={CalendarCheck} accent="success" delay={0.12} />
        <StatCard label={t('admin.statRevenue')} value={formatDZD(data.revenueMonth, lang)} icon={CircleDollarSign} accent="warning" delay={0.18} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0"><div><CardTitle>{t('admin.bookingTrend')}</CardTitle><p className="mt-1 text-xs text-muted-foreground">{t('admin.bookingTrendSub')}</p></div><Badge variant="secondary">14 {t('common.days')}</Badge></CardHeader>
          <CardContent><TrendAreaChart data={trend} xKey="label" yKey="count" /></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0"><CardTitle>{t('admin.specialtyMix')}</CardTitle><Stethoscope className="h-4 w-4 text-primary" /></CardHeader>
          <CardContent>{data.specialtyMix.length ? <SpecialtyPieChart data={data.specialtyMix} /> : <EmptyState title={t('ui.emptyTitle')} />}</CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader className="flex-row items-center justify-between space-y-0"><CardTitle>{t('admin.recentBookings')}</CardTitle><Link to="/admin/appointments" className="text-xs font-bold text-primary hover:underline">{t('common.viewAll')}</Link></CardHeader>
        <CardContent>
          {data.recent.length === 0 ? <EmptyState title={t('admin.noRecent')} /> : <div className="divide-y">
            {data.recent.map((a, i) => <motion.div key={a.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .04 }} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary"><CalendarCheck size={17} /></span>
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{a.patientName} <span className="font-normal text-muted-foreground">→</span> Dr. {a.doctorName}</p><p className="mt-0.5 text-xs text-muted-foreground">{a.specialty} · {formatDateTime(a.startTime, lang)}</p></div>
              <StatusBadge status={a.status} label={t(`status.${a.status}`)} />
            </motion.div>)}
          </div>}
        </CardContent>
      </Card>
    </PageTransition>
  );
}

interface Reports {
  monthly: { month: string; total: number; completed: number; cancelled: number; revenue: number }[];
  statusBreakdown: { status: string; count: number }[];
  wilayaMix: { wilaya: string; count: number }[];
  newUsers: { role: string; count: number }[];
}

export function AdminReports() {
  const { t, lang } = useI18n();
  const [data, setData] = useState<Reports | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get<Reports>('/admin/reports').then(setData).catch(() => {}).finally(() => setLoading(false)); }, []);

  const series = useMemo(() => (data?.monthly || []).map((x) => {
    const [year, month] = x.month.split('-').map(Number);
    const locale = lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-FR' : 'en-GB';
    return { ...x, label: new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(year, month - 1, 1))) };
  }), [data, lang]);
  const statusLabels: Record<string, string> = {};
  for (const key of ['pending','confirmed','completed','cancelled','rejected','reschedule_requested']) statusLabels[key] = t(`status.${key}`);

  return (
    <PageTransition>
      <PageHeader title={t('admin.reports')} description={t('admin.reportsSubtitle')} />
      {loading ? <div className="grid gap-6 xl:grid-cols-2">{[0,1,2,3].map((i)=><Skeleton key={i} className="h-72" />)}</div> : !data ? <EmptyState icon="doctor" title={t('ui.errorTitle')} description={t('ui.errorDesc')} /> : <>
        <div className="grid gap-6 xl:grid-cols-2">
          <Card><CardHeader><CardTitle>{t('admin.monthlySeries')}</CardTitle></CardHeader><CardContent><TrendAreaChart data={series} xKey="label" yKey="total" /></CardContent></Card>
          <Card><CardHeader><CardTitle>{t('admin.monthlyRevenue')}</CardTitle></CardHeader><CardContent><RevenueLineChart data={series} xKey="label" yKey="revenue" /></CardContent></Card>
          <Card><CardHeader><CardTitle>{t('admin.statusBreakdown')}</CardTitle></CardHeader><CardContent><StatusDonut data={data.statusBreakdown} labels={statusLabels} /></CardContent></Card>
          <Card><CardHeader><CardTitle>{t('admin.wilayaMix')}</CardTitle></CardHeader><CardContent>{data.wilayaMix.length ? <LoadBarChart data={data.wilayaMix.map((x)=>({name:x.wilaya,count:x.count}))} xKey="name" yKey="count" /> : <EmptyState title={t('ui.emptyTitle')} />}</CardContent></Card>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {['patient','doctor','admin'].filter((role)=>role!=='admin').map((role)=>{
            const count = data.newUsers.find((x)=>x.role===role)?.count || 0;
            return <Card key={role}><CardContent className="flex items-center justify-between p-5"><div><p className="text-xs font-semibold text-muted-foreground">{t('role.'+role)} · {t('common.last30Days')}</p><p className="mt-1 text-2xl font-extrabold">{count}</p></div><UserRoundCheck className="h-6 w-6 text-primary" /></CardContent></Card>;
          })}
        </div>
      </>}
    </PageTransition>
  );
}
