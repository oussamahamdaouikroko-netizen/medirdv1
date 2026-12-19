import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Search, ShieldCheck, Stethoscope, UserRound, UserRoundX, Users } from 'lucide-react';
import { useI18n } from '@/i18n';
import { api, ApiError } from '@/lib/api';
import { useToast } from '@/lib/toast';
import { PageTransition, EmptyState, AvatarUser, StatusBadge } from '@/components/shared';
import { Button, Card, CardContent, Input, PageHeader, Skeleton, Badge } from '@/components/ui/primitives';
import { ConfirmDialog, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/overlays';
import { formatDZD, formatDate, formatDateTime, cn } from '@/lib/utils';

interface DoctorRow {
  id: number; firstName: string; lastName: string; email: string; phone?: string; wilaya?: string;
  status: string; createdAt: string; specialty: string; verified: boolean; price: number; rating: number;
  reviewsCount: number; clinicName?: string; appointments: number;
}
interface PatientRow {
  id: number; firstName: string; lastName: string; email: string; phone?: string; wilaya?: string; commune?: string;
  status: string; createdAt: string; appointments: number; favorites: number;
}

function useAdminAction(reload: () => void) {
  const { t } = useI18n();
  const { toast } = useToast();
  const [target, setTarget] = useState<{ id: number; name: string; action: string; role: 'doctor' | 'user' } | null>(null);
  const [busy, setBusy] = useState(false);
  const execute = async () => {
    if (!target) return;
    setBusy(true);
    try {
      if (target.action === 'verify' || target.action === 'unverify') {
        await api.patch(`/admin/doctors/${target.id}/verify`, { verified: target.action === 'verify' });
      } else {
        await api.patch(`/admin/users/${target.id}/status`, { status: target.action === 'suspend' ? 'suspended' : 'active' });
      }
      toast({ variant: 'success', title: t(target.action === 'verify' ? 'admin.verified' : target.action === 'unverify' ? 'admin.unverify' : target.action === 'suspend' ? 'admin.suspended' : 'admin.active') });
      setTarget(null); reload();
    } catch (err) {
      toast({ variant: 'error', title: t('common.error'), description: err instanceof ApiError ? err.message : '' });
    } finally { setBusy(false); }
  };
  const dialog = (
    <ConfirmDialog
      open={!!target}
      onOpenChange={(open) => !open && setTarget(null)}
      title={target?.action === 'verify' ? t('admin.confirmVerify') : target?.action === 'suspend' ? t('admin.confirmSuspend') : t(target?.action === 'unverify' ? 'admin.unverify' : 'admin.activate')}
      description={target?.action === 'verify' ? t('admin.confirmVerifyDesc') : target?.action === 'suspend' ? t('admin.confirmSuspendDesc') : undefined}
      confirmLabel={target ? t(`admin.${target.action}`) : undefined}
      cancelLabel={t('common.cancel')}
      destructive={target?.action === 'suspend' || target?.action === 'unverify'}
      onConfirm={execute}
    />
  );
  return { ask: setTarget, dialog, busy };
}

const DOCTOR_FILTERS = ['all', 'pending', 'verified', 'suspended'] as const;

export function AdminDoctors() {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<DoctorRow[]>([]);
  const [loading, setLoading] = useState(true);
  const load = () => {
    setLoading(true);
    const qs = new URLSearchParams({ filter, q: query });
    api.get<{ items: DoctorRow[] }>(`/admin/doctors?${qs}`).then((r) => setItems(r.items)).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(() => { const h = setTimeout(load, 180); return () => clearTimeout(h); }, [filter, query]);
  const action = useAdminAction(load);

  return (
    <PageTransition>
      <PageHeader title={t('admin.doctors')} description={t('admin.doctorsSubtitle')} />
      <div className="mb-5 space-y-3">
        <div className="relative max-w-lg"><Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="ps-9" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder={t('admin.searchDoctor')} /></div>
        <div className="flex gap-2 overflow-x-auto pb-1">{DOCTOR_FILTERS.map((f)=> <button key={f} onClick={()=>setFilter(f)} className={cn('shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold',filter===f?'border-primary bg-primary text-primary-foreground':'bg-card hover:border-primary/40')}>{t(`admin.filter${f[0].toUpperCase()+f.slice(1)}`)}</button>)}</div>
      </div>
      {loading ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{[0,1,2].map((i)=><Skeleton key={i} className="h-56" />)}</div> : items.length===0 ? <EmptyState icon="doctor" title={t('ui.emptyTitle')} description={t('admin.noDoctors')} /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((d,i)=><motion.div key={d.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:Math.min(i*.035,.35)}} className="rounded-2xl border bg-card p-5 shadow-soft">
            <div className="flex items-start gap-3"><AvatarUser first={d.firstName} last={d.lastName} size={46} /><div className="min-w-0 flex-1"><p className="truncate font-bold">Dr. {d.firstName} {d.lastName}</p><p className="truncate text-xs text-primary">{d.specialty}</p><p className="mt-1 truncate text-[11px] text-muted-foreground">{d.email}</p></div><StatusBadge status={d.status==='suspended'?'cancelled':d.verified?'completed':'pending'} label={t(d.status==='suspended'?'admin.suspended':d.verified?'admin.verified':'admin.pending')} /></div>
            <div className="mt-4 grid grid-cols-2 gap-2 border-y py-3 text-xs"><div><p className="text-muted-foreground">{t('admin.fee')}</p><p className="mt-1 font-bold">{formatDZD(d.price,lang)}</p></div><div><p className="text-muted-foreground">{t('admin.appointmentsCount')}</p><p className="mt-1 font-bold">{d.appointments}</p></div><div><p className="text-muted-foreground">{t('common.wilaya')}</p><p className="mt-1 font-bold">{d.wilaya||'—'}</p></div><div><p className="text-muted-foreground">{t('common.joined')}</p><p className="mt-1 font-bold">{formatDate(d.createdAt.slice(0,10),lang)}</p></div></div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" variant={d.verified?'outline':'default'} onClick={()=>action.ask({id:d.id,name:`Dr. ${d.firstName} ${d.lastName}`,action:d.verified?'unverify':'verify',role:'doctor'})}><ShieldCheck size={14}/>{t(d.verified?'admin.unverify':'admin.verify')}</Button>
              <Button size="sm" variant={d.status==='suspended'?'success':'destructive'} onClick={()=> action.ask({id:d.id,name:`Dr. ${d.firstName} ${d.lastName}`,action:d.status==='suspended'?'activate':'suspend',role:'doctor'})}>{d.status==='suspended'?t('admin.activate'):t('admin.suspend')}</Button>
            </div>
          </motion.div>)}
        </div>
      )}
      {action.dialog}
    </PageTransition>
  );
}

export function AdminVerification() {
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const [items,setItems]=useState<DoctorRow[]>([]);
  const [loading,setLoading]=useState(true);
  const [busyId,setBusyId]=useState<number|null>(null);
  const load=()=>{setLoading(true);api.get<{items:DoctorRow[]}>('/admin/doctors?filter=pending').then(r=>setItems(r.items)).catch(()=>{}).finally(()=>setLoading(false));};
  useEffect(load,[]);
  const verify=async(id:number)=>{setBusyId(id);try{await api.patch(`/admin/doctors/${id}/verify`,{verified:true});toast({variant:'success',title:t('admin.verified')});load();}catch(e){toast({variant:'error',title:t('common.error'),description:e instanceof ApiError?e.message:''});}finally{setBusyId(null);}};
  return <PageTransition><PageHeader title={t('admin.verification')} description={t('admin.verificationSubtitle')} actions={<Badge variant="warning">{items.length}</Badge>} />
    {loading?<div className="grid gap-4 md:grid-cols-2">{[0,1].map(i=><Skeleton key={i} className="h-48" />)}</div>:items.length===0?<EmptyState icon="alert" title={t('admin.noPendingDoctors')} description={t('admin.noPendingDoctorsDesc')} />:
    <div className="grid gap-4 md:grid-cols-2">{items.map((d,i)=><motion.div key={d.id} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:i*.05}}><Card><CardContent className="p-5"><div className="flex items-center gap-3"><AvatarUser first={d.firstName} last={d.lastName} size={50}/><div className="min-w-0 flex-1"><h2 className="truncate font-bold">Dr. {d.firstName} {d.lastName}</h2><p className="text-sm text-primary">{d.specialty}</p><p className="truncate text-xs text-muted-foreground">{d.email}</p></div><Badge variant="warning">{t('admin.pending')}</Badge></div><div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-muted/50 p-3 text-xs"><div><p className="text-muted-foreground">{t('common.phone')}</p><p className="mt-1 font-semibold">{d.phone||'—'}</p></div><div><p className="text-muted-foreground">{t('common.wilaya')}</p><p className="mt-1 font-semibold">{d.wilaya||'—'}</p></div><div><p className="text-muted-foreground">{t('doctor.clinicName')}</p><p className="mt-1 font-semibold">{d.clinicName||'—'}</p></div><div><p className="text-muted-foreground">{t('common.joined')}</p><p className="mt-1 font-semibold">{formatDate(d.createdAt.slice(0,10),lang)}</p></div></div><Button className="mt-4 w-full" loading={busyId===d.id} onClick={()=>verify(d.id)}><Check size={15}/>{t('admin.approve')}</Button></CardContent></Card></motion.div>)}</div>}
  </PageTransition>;
}

export function AdminPatients() {
  const { t, lang } = useI18n();
  const [query,setQuery]=useState('');
  const [items,setItems]=useState<PatientRow[]>([]);
  const [loading,setLoading]=useState(true);
  const load=()=>{setLoading(true);api.get<{items:PatientRow[]}>(`/admin/patients?q=${encodeURIComponent(query)}`).then(r=>setItems(r.items)).catch(()=>{}).finally(()=>setLoading(false));};
  useEffect(()=>{const h=setTimeout(load,180);return()=>clearTimeout(h);},[query]);
  const action=useAdminAction(load);
  return <PageTransition><PageHeader title={t('admin.patients')} description={t('admin.patientsSubtitle')} />
    <div className="relative mb-5 max-w-lg"><Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"/><Input className="ps-9" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('admin.searchPatient')}/></div>
    {loading?<div className="space-y-3">{[0,1,2].map(i=><Skeleton key={i} className="h-20" />)}</div>:items.length===0?<EmptyState icon="doctor" title={t('ui.emptyTitle')}/>:<div className="space-y-2.5">{items.map((p,i)=><motion.div key={p.id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:Math.min(i*.025,.35)}} className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-soft sm:flex-row sm:items-center"><AvatarUser first={p.firstName} last={p.lastName} size={42}/><div className="min-w-0 flex-1"><p className="truncate font-bold">{p.firstName} {p.lastName}</p><p className="truncate text-xs text-muted-foreground">{p.email} · {p.phone||'—'}</p></div><div className="grid grid-cols-2 gap-x-5 text-xs sm:w-44"><span className="text-muted-foreground">{t('admin.appointmentsCount')}</span><b>{p.appointments}</b><span className="text-muted-foreground">{t('admin.favorites')}</span><b>{p.favorites}</b></div><StatusBadge status={p.status==='suspended'?'cancelled':'completed'} label={t(p.status==='suspended'?'admin.suspended':'admin.active')}/><Button size="sm" variant={p.status==='suspended'?'success':'destructive'} onClick={()=>action.ask({id:p.id,name:`${p.firstName} ${p.lastName}`,action:p.status==='suspended'?'activate':'suspend',role:'user'})}>{p.status==='suspended'?t('admin.activate'):t('admin.suspend')}</Button></motion.div>)}</div>}
    {action.dialog}
  </PageTransition>;
}

const APPT_FILTERS=['all','pending','confirmed','reschedule_requested','completed','cancelled','rejected'];
interface AdminAppointment {id:number;startTime:string;endTime:string;status:string;price:number;paymentMethod:string;paymentStatus:string;patient:{id:number;name:string;phone?:string};doctor:{id:number;name:string;specialty:string}}
export function AdminAppointments() {
  const {t,lang}=useI18n();
  const [query,setQuery]=useState('');const [status,setStatus]=useState('all');const [page,setPage]=useState(1);const [items,setItems]=useState<AdminAppointment[]>([]);const [total,setTotal]=useState(0);const [pages,setPages]=useState(1);const [loading,setLoading]=useState(true);
  useEffect(()=>{setLoading(true);const qs=new URLSearchParams({q:query,status,page:String(page),limit:'25'});api.get<any>(`/admin/appointments?${qs}`).then(r=>{setItems(r.items);setTotal(r.total);setPages(r.pages);}).catch(()=>{}).finally(()=>setLoading(false));},[query,status,page]);
  return <PageTransition><PageHeader title={t('admin.monitoring')} description={t('admin.monitoringSubtitle')} />
    <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_220px]"><div className="relative"><Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"/><Input className="ps-9" value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}} placeholder={t('admin.searchAppt')}/></div><Select value={status} onValueChange={s=>{setStatus(s);setPage(1);}}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>{APPT_FILTERS.map(s=><SelectItem key={s} value={s}>{s==='all'?t('common.all'):t(`status.${s}`)}</SelectItem>)}</SelectContent></Select></div>
    <Card><CardContent className="p-0">
      {loading?<div className="space-y-2 p-4">{[0,1,2,3].map(i=><Skeleton key={i} className="h-16" />)}</div>:items.length===0?<div className="p-8"><EmptyState icon="calendar" title={t('ui.emptyTitle')}/></div>:<>
        <div className="hidden overflow-x-auto md:block"><table className="w-full text-left text-sm"><thead className="bg-muted/50 text-[11px] uppercase tracking-wide text-muted-foreground"><tr><th className="px-4 py-3">{t('common.date')}</th><th className="px-4 py-3">{t('admin.patients')}</th><th className="px-4 py-3">{t('admin.doctors')}</th><th className="px-4 py-3">{t('common.status')}</th><th className="px-4 py-3">{t('admin.fee')}</th><th className="px-4 py-3">{t('booking.payment')}</th></tr></thead><tbody className="divide-y">{items.map(a=><tr key={a.id} className="hover:bg-muted/30"><td className="whitespace-nowrap px-4 py-3 font-medium">{formatDateTime(a.startTime,lang)}</td><td className="px-4 py-3"><p className="font-semibold">{a.patient.name}</p><p className="text-xs text-muted-foreground">{a.patient.phone||'—'}</p></td><td className="px-4 py-3"><p className="font-semibold">Dr. {a.doctor.name}</p><p className="text-xs text-muted-foreground">{a.doctor.specialty}</p></td><td className="px-4 py-3"><StatusBadge status={a.status} label={t(`status.${a.status}`)}/></td><td className="whitespace-nowrap px-4 py-3 font-bold">{formatDZD(a.price,lang)}</td><td className="px-4 py-3"><span className="capitalize">{a.paymentMethod}</span><p className="text-xs text-muted-foreground">{t(`status.${a.paymentStatus}`)}</p></td></tr>)}</tbody></table></div>
        <div className="space-y-3 p-3 md:hidden">{items.map(a=><div key={a.id} className="rounded-xl border p-4"><div className="flex items-start justify-between gap-2"><div><p className="font-bold">{formatDateTime(a.startTime,lang)}</p><p className="mt-1 text-xs text-muted-foreground">{a.patient.name} → Dr. {a.doctor.name}</p><p className="text-xs text-muted-foreground">{a.doctor.specialty}</p></div><StatusBadge status={a.status} label={t(`status.${a.status}`)}/></div><div className="mt-3 flex justify-between border-t pt-3 text-xs"><b>{formatDZD(a.price,lang)}</b><span className="capitalize text-muted-foreground">{a.paymentMethod} · {t(`status.${a.paymentStatus}`)}</span></div></div>)}</div>
      </>}
    </CardContent></Card>
    <div className="mt-4 flex items-center justify-between text-sm"><p className="text-xs text-muted-foreground">{total} {t('common.results')}</p><div className="flex items-center gap-2"><Button variant="outline" size="icon" aria-label={t('common.previous')} disabled={page<=1} onClick={()=>setPage(p=>p-1)}><ChevronLeft size={16}/></Button><span className="text-xs font-semibold">{page} / {pages}</span><Button variant="outline" size="icon" aria-label={t('common.next')} disabled={page>=pages} onClick={()=>setPage(p=>p+1)}><ChevronRight size={16}/></Button></div></div>
  </PageTransition>;
}
