import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Eye, KeyRound, Languages, Palette, UserRound } from 'lucide-react';
import { useI18n, LANGS } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { api, ApiError } from '@/lib/api';
import { useToast } from '@/lib/toast';
import { PageTransition, AvatarUser } from '@/components/shared';
import { SPECIALTIES } from '@/data/specialties';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label, PageHeader, Textarea, Badge } from '@/components/ui/primitives';
import { ThemeToggle } from '@/components/widgets';
import { cn } from '@/lib/utils';

const LANG_OPTIONS = ['fr', 'ar', 'en'] as const;
const CONSULTATION_TYPES = ['in_person', 'video'] as const;
function asStringArray(value: unknown, fallback: string[]) {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === 'string') {
    try { const parsed = JSON.parse(value); if (Array.isArray(parsed)) return parsed.map(String); } catch {}
    return value.split(',').map((x) => x.trim()).filter(Boolean);
  }
  return fallback;
}

export function DoctorSettings() {
  const { t, lang, setLang } = useI18n();
  const { user, doctor, reload, logout } = useAuth();
  const { toast } = useToast();
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingAccount, setSavingAccount] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [profile, setProfile] = useState({ specialty: '', bio: '', degree: '', yearsExperience: 0, clinicName: '', address: '', price: 0, whatsapp: '', languages: ['fr', 'ar'] as string[], consultationTypes: ['in_person'] as string[] });
  const [account, setAccount] = useState({ firstName: '', lastName: '', phone: '' });
  const [password, setPassword] = useState({ current: '', next: '', confirm: '' });

  useEffect(() => {
    if (!doctor) return;
    setProfile({
      specialty: doctor.specialty || '', bio: doctor.bio || '', degree: doctor.degree || '',
      yearsExperience: Number(doctor.years_experience) || 0, clinicName: doctor.clinic_name || '',
      address: doctor.address || '', price: Number(doctor.price) || 0, whatsapp: doctor.whatsapp || '',
      languages: asStringArray(doctor.languages, ['fr', 'ar']),
      consultationTypes: asStringArray(doctor.consultation_types, ['in_person']),
    });
  }, [doctor]);
  useEffect(() => {
    if (user) setAccount({ firstName: user.firstName || '', lastName: user.lastName || '', phone: user.phone || '' });
  }, [user]);

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault(); setSavingProfile(true);
    try { await api.put('/doctor/profile', profile); await reload(); toast({ variant: 'success', title: t('doctor.profileSaved') }); }
    catch (err) { toast({ variant: 'error', title: t('common.error'), description: err instanceof ApiError ? err.message : '' }); }
    finally { setSavingProfile(false); }
  };
  const saveAccount = async (e: React.FormEvent) => {
    e.preventDefault(); setSavingAccount(true);
    try { await api.put('/me/profile', account); await reload(); toast({ variant: 'success', title: t('patient.profileSaved') }); }
    catch (err) { toast({ variant: 'error', title: t('common.error'), description: err instanceof ApiError ? err.message : '' }); }
    finally { setSavingAccount(false); }
  };
  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.next !== password.confirm) { toast({ variant: 'error', title: t('err.passwordMatch') }); return; }
    setSavingPassword(true);
    try {
      await api.put('/me/password', { currentPassword: password.current, newPassword: password.next });
      toast({ variant: 'success', title: t('patient.passwordUpdated') });
      setPassword({ current: '', next: '', confirm: '' });
      await logout(); window.location.assign('/login');
    } catch (err) { toast({ variant: 'error', title: t('common.error'), description: err instanceof ApiError ? err.message : '' }); }
    finally { setSavingPassword(false); }
  };
  const toggleValue = (key: 'languages' | 'consultationTypes', value: string) => setProfile((p) => ({ ...p, [key]: p[key].includes(value) ? p[key].filter((x) => x !== value) : [...p[key], value] }));

  return (
    <PageTransition>
      <PageHeader title={t('doctor.doctorSettings')} description={t('doctor.publicProfileDesc')} actions={<Link to={`/doctors/${user?.id}`}><Button variant="outline"><Eye className="h-4 w-4" />{t('doctor.viewPublicProfile')}</Button></Link>} />
      <div className="grid gap-6 xl:grid-cols-[1fr_330px]">
        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>{t('doctor.publicProfile')}</CardTitle><p className="text-sm text-muted-foreground">{t('doctor.publicProfileDesc')}</p></CardHeader>
            <CardContent>
              <form onSubmit={saveProfile} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><Label>{t('common.specialty')}</Label><select value={profile.specialty} onChange={(e) => setProfile({ ...profile, specialty: e.target.value })} className="focus-ring h-10 w-full rounded-lg border border-input bg-card px-3 text-sm"><option value="">{t('common.select')}</option>{SPECIALTIES.map((s) => <option key={s.id} value={s.id}>{s.id}</option>)}</select></div>
                  <div><Label>{t('auth.degree')}</Label><Input value={profile.degree} onChange={(e) => setProfile({ ...profile, degree: e.target.value })} maxLength={120} /></div>
                  <div><Label>{t('doctor.clinicName')}</Label><Input value={profile.clinicName} onChange={(e) => setProfile({ ...profile, clinicName: e.target.value })} maxLength={120} /></div>
                  <div><Label>{t('doctor.clinicAddress')}</Label><Input value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} maxLength={200} /></div>
                  <div><Label>{t('doctor.fee')}</Label><Input type="number" min={0} max={100000} value={profile.price} onChange={(e) => setProfile({ ...profile, price: Number(e.target.value) })} /></div>
                  <div><Label>{t('auth.experience')}</Label><Input type="number" min={0} max={60} value={profile.yearsExperience} onChange={(e) => setProfile({ ...profile, yearsExperience: Number(e.target.value) })} /></div>
                </div>
                <div><Label>{t('doctor.bio')}</Label><Textarea value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} maxLength={2000} rows={5} /><p className="mt-1 text-right text-[11px] text-muted-foreground">{profile.bio.length}/2000</p></div>
                <div><Label>{t('doctor.languages')}</Label><div className="mt-2 flex flex-wrap gap-2">{LANG_OPTIONS.map((item) => <button key={item} type="button" onClick={() => toggleValue('languages', item)} className={cn('rounded-full border px-3 py-1.5 text-xs font-bold capitalize transition-colors', profile.languages.includes(item) ? 'border-primary bg-primary/10 text-primary' : 'hover:border-primary/40')}>{LANGS.find((option) => option.id === item)?.label || item}</button>)}</div></div>
                <div><Label>{t('doctor.consultationTypes')}</Label><div className="mt-2 flex flex-wrap gap-2">{CONSULTATION_TYPES.map((item) => <button key={item} type="button" onClick={() => toggleValue('consultationTypes', item)} className={cn('rounded-full border px-3 py-1.5 text-xs font-bold transition-colors', profile.consultationTypes.includes(item) ? 'border-primary bg-primary/10 text-primary' : 'hover:border-primary/40')}>{t(`doctor.${item}`)}</button>)}</div></div>
                <div className="rounded-xl border border-turquoise-500/25 bg-turquoise-500/5 p-4"><Label>{t('doctor.whatsapp')}</Label><Input value={profile.whatsapp} onChange={(e) => setProfile({ ...profile, whatsapp: e.target.value })} placeholder="0550 12 34 56" /><p className="mt-2 text-xs text-muted-foreground">{t('doctor.whatsappDesc')}</p></div>
                <Button type="submit" loading={savingProfile}><Check className="h-4 w-4" />{t('common.save')}</Button>
              </form>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><UserRound className="h-4 w-4 text-primary" />{t('patient.personalInfo')}</CardTitle></CardHeader>
            <CardContent><form onSubmit={saveAccount} className="grid gap-4 sm:grid-cols-2">
              <div><Label>{t('auth.firstName')}</Label><Input value={account.firstName} onChange={(e) => setAccount({ ...account, firstName: e.target.value })} required /></div>
              <div><Label>{t('auth.lastName')}</Label><Input value={account.lastName} onChange={(e) => setAccount({ ...account, lastName: e.target.value })} required /></div>
              <div><Label>{t('common.email')}</Label><Input value={user?.email || ''} disabled /></div>
              <div><Label>{t('common.phone')}</Label><Input value={account.phone} onChange={(e) => setAccount({ ...account, phone: e.target.value })} placeholder="0550 12 34 56" /></div>
              <div className="sm:col-span-2"><Button type="submit" loading={savingAccount}>{t('common.save')}</Button></div>
            </form></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><KeyRound className="h-4 w-4 text-primary" />{t('patient.changePassword')}</CardTitle></CardHeader>
            <CardContent><form onSubmit={changePassword} className="grid gap-4 sm:grid-cols-3">
              <div><Label>{t('patient.currentPassword')}</Label><Input type="password" value={password.current} onChange={(e) => setPassword({ ...password, current: e.target.value })} autoComplete="current-password" required /></div>
              <div><Label>{t('patient.newPassword')}</Label><Input type="password" value={password.next} onChange={(e) => setPassword({ ...password, next: e.target.value })} autoComplete="new-password" minLength={8} required /></div>
              <div><Label>{t('auth.confirmPassword')}</Label><Input type="password" value={password.confirm} onChange={(e) => setPassword({ ...password, confirm: e.target.value })} autoComplete="new-password" required /></div>
              <div className="sm:col-span-3"><Button type="submit" loading={savingPassword}>{t('patient.updatePassword')}</Button></div>
            </form></CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <Card><CardContent className="flex flex-col items-center p-6 text-center"><AvatarUser first={user?.firstName} last={user?.lastName} size={78} ring /><p className="mt-4 font-bold">Dr. {user?.firstName} {user?.lastName}</p><p className="text-sm text-muted-foreground">{user?.email}</p><Badge variant={doctor?.verified ? 'success' : 'warning'} className="mt-3">{t(doctor?.verified ? 'doctor.verifiedBanner' : 'doctor.verificationPending')}</Badge></CardContent></Card>
          <Card><CardHeader><CardTitle className="flex items-center gap-2"><Palette className="h-4 w-4 text-primary" />{t('patient.appearance')}</CardTitle></CardHeader><CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border p-3"><p className="text-sm font-semibold">{t('patient.theme')}</p><ThemeToggle /></div>
            <div><Label className="flex items-center gap-2"><Languages className="h-4 w-4" />{t('patient.languageSection')}</Label><div className="mt-2 grid gap-2">{LANGS.map((item) => <button type="button" key={item.id} onClick={() => setLang(item.id)} className={cn('rounded-lg border px-3 py-2 text-start text-sm font-semibold', lang === item.id ? 'border-primary bg-primary/5 text-primary' : 'hover:border-primary/40')}>{item.label}</button>)}</div></div>
          </CardContent></Card>
        </div>
      </div>
    </PageTransition>
  );
}
