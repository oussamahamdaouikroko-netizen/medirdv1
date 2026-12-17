import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Mail, MessageSquare, Settings2 } from 'lucide-react';
import { useI18n } from '@/i18n';
import { api, ApiError } from '@/lib/api';
import { useToast } from '@/lib/toast';
import { PageTransition, EmptyState } from '@/components/shared';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label, PageHeader, Skeleton, Textarea, Badge } from '@/components/ui/primitives';
import { Switch } from '@/components/ui/overlays';
import { formatDateTime } from '@/lib/utils';

interface Settings {
  platformName: string;
  bookingWindowDays: string;
  cancellationPolicyHours: string;
  maintenance: string;
  supportEmail: string;
  defaultCurrency: string;
}
interface ContactMessage {
  id: number; name: string; email: string; phone?: string; subject: string; body: string; handled: boolean; createdAt: string;
}
const DEFAULTS: Settings = { platformName: 'Medirdv', bookingWindowDays: '30', cancellationPolicyHours: '6', maintenance: '0', supportEmail: 'support@medirdv.dz', defaultCurrency: 'DZD' };

export function AdminSettings() {
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [messageBusy, setMessageBusy] = useState<number | null>(null);

  const load = () => {
    setLoading(true);
    Promise.all([api.get<{ settings: Settings }>('/admin/settings'), api.get<{ items: ContactMessage[] }>('/admin/messages')])
      .then(([s, m]) => { setSettings({ ...DEFAULTS, ...s.settings }); setMessages(m.items); })
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      const payload = { ...settings, maintenance: settings.maintenance === '1' ? '1' : '0' };
      const r = await api.put<{ settings: Settings }>('/admin/settings', payload);
      setSettings({ ...DEFAULTS, ...r.settings });
      toast({ variant: 'success', title: t('admin.settingsSaved') });
    } catch (err) { toast({ variant: 'error', title: t('common.error'), description: err instanceof ApiError ? err.message : '' }); }
    finally { setSaving(false); }
  };

  const toggleHandled = async (msg: ContactMessage) => {
    setMessageBusy(msg.id);
    try {
      await api.patch(`/admin/messages/${msg.id}`, { handled: !msg.handled });
      setMessages((old) => old.map((m) => m.id === msg.id ? { ...m, handled: !m.handled } : m));
    } catch (err) { toast({ variant: 'error', title: t('common.error'), description: err instanceof ApiError ? err.message : '' }); }
    finally { setMessageBusy(null); }
  };

  if (loading) return <PageTransition><PageHeader title={t('admin.platformSettings')} /><div className="grid gap-6 lg:grid-cols-2"><Skeleton className="h-96"/><Skeleton className="h-96"/></div></PageTransition>;

  return (
    <PageTransition>
      <PageHeader title={t('admin.platformSettings')} description={t('admin.settingsSubtitle')} />
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="h-fit">
          <CardHeader><CardTitle className="flex items-center gap-2"><Settings2 className="h-4 w-4 text-primary" />{t('admin.platformSettings')}</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={save} className="space-y-4">
              <div><Label>{t('admin.platformName')}</Label><Input value={settings.platformName} onChange={(e)=>setSettings({...settings,platformName:e.target.value})} maxLength={80} required /></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><Label>{t('admin.bookingWindow')}</Label><Input type="number" min={1} max={30} value={settings.bookingWindowDays} onChange={(e)=>setSettings({...settings,bookingWindowDays:e.target.value})} /></div>
                <div><Label>{t('admin.cancellationPolicy')}</Label><Input type="number" min={0} max={168} value={settings.cancellationPolicyHours} onChange={(e)=>setSettings({...settings,cancellationPolicyHours:e.target.value})} /></div>
              </div>
              <div><Label>{t('admin.supportEmail')}</Label><Input type="email" value={settings.supportEmail} onChange={(e)=>setSettings({...settings,supportEmail:e.target.value})} required /></div>
              <div><Label>{t('admin.defaultCurrency')}</Label><Input value="DZD" disabled /><p className="mt-1 text-xs text-muted-foreground">{t('admin.currencyLocked')}</p></div>
              <div className="flex items-center justify-between rounded-xl border p-4"><div className="pe-4"><p className="text-sm font-bold">{t('admin.maintenance')}</p><p className="mt-1 text-xs text-muted-foreground">{t('admin.maintenanceDesc')}</p></div><Switch checked={settings.maintenance === '1'} onCheckedChange={(v)=>setSettings({...settings,maintenance:v?'1':'0'})} /></div>
              <Button type="submit" loading={saving}><Check className="h-4 w-4" />{t('common.save')}</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0"><div><CardTitle className="flex items-center gap-2"><MessageSquare className="h-4 w-4 text-primary" />{t('admin.messages')}</CardTitle><p className="mt-1 text-sm text-muted-foreground">{messages.length} {t('common.results')}</p></div><Badge variant="secondary">{messages.filter((m)=>!m.handled).length} {t('admin.unhandled')}</Badge></CardHeader>
          <CardContent>
            {messages.length===0 ? <EmptyState icon="inbox" title={t('admin.noMessages')} /> : <div className="max-h-[720px] space-y-3 overflow-y-auto pe-1">
              {messages.map((m,i)=><motion.article key={m.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:Math.min(i*.03,.35)}} className="rounded-xl border p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start"><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-bold">{m.subject}</h3><Badge variant={m.handled?'success':'warning'}>{t(m.handled?'admin.handled':'admin.unhandled')}</Badge></div><p className="mt-1 text-xs text-muted-foreground">{m.name} · <a className="hover:text-primary" href={`mailto:${m.email}`}>{m.email}</a>{m.phone?` · ${m.phone}`:''}</p><p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{m.body}</p><p className="mt-2 text-[11px] text-muted-foreground">{formatDateTime(m.createdAt,lang)}</p></div><Button size="sm" variant={m.handled?'outline':'secondary'} loading={messageBusy===m.id} onClick={()=>toggleHandled(m)}>{m.handled?t('admin.unhandled'):t('admin.markHandled')}</Button></div>
              </motion.article>)}
            </div>}
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}
