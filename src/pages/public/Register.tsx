import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, GraduationCap, HeartPulse, Mail, MapPin, Phone, User, UserPlus, Lock } from 'lucide-react';
import { useI18n } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/lib/toast';
import { ApiError } from '@/lib/api';
import { Logo } from '@/components/Logo';
import { PageTransition } from '@/components/shared';
import { Button, Input, Label, Card, Textarea } from '@/components/ui/primitives';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/overlays';
import { WILAYAS, communesOf } from '@/data/algeria';
import { SPECIALTIES } from '@/data/specialties';
import { isPhoneDZ, cn, safeLocalRedirect } from '@/lib/utils';

export function RegisterPatient() {
  return <RegisterFlow mode="patient" />;
}
export function RegisterDoctor() {
  return <RegisterFlow mode="doctor" />;
}

function RegisterFlow({ mode }: { mode: 'patient' | 'doctor' }) {
  const { t, lang, setLang } = useI18n();
  const { user, register } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = params.get('next');

  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);

  // Shared fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [wilaya, setWilaya] = useState('');
  const [commune, setCommune] = useState('');

  // Doctor fields
  const [specialty, setSpecialty] = useState('');
  const [degree, setDegree] = useState('');
  const [years, setYears] = useState('5');
  const [clinic, setClinic] = useState('');
  const [address, setAddress] = useState('');
  const [fee, setFee] = useState('3000');
  const [whatsapp, setWhatsapp] = useState('');
  const [bio, setBio] = useState('');

  const communes = useMemo(() => (wilaya ? communesOf(wilaya) : []), [wilaya]);

  if (user) {
    const home = user.role === 'admin' ? '/admin' : user.role === 'doctor' ? '/doctor' : '/patient';
    return <Navigate to={safeLocalRedirect(next, home)} replace />;
  }

  const validateBasics = () => {
    const e: Record<string, string> = {};
    if (firstName.trim().length < 2) e.firstName = t('err.required');
    if (lastName.trim().length < 2) e.lastName = t('err.required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) e.email = t('err.email');
    if (!isPhoneDZ(phone)) e.phone = t('err.phone');
    if (password.length < 8) e.password = t('err.password');
    if (password !== confirm) e.confirm = t('err.passwordMatch');
    if (!wilaya) e.wilaya = t('err.required');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validatePractice = () => {
    const e: Record<string, string> = {};
    if (!specialty) e.specialty = t('err.required');
    if (!fee || Number(fee) < 0) e.fee = t('err.required');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    setBusy(true);
    setServerError(null);
    try {
      const payload: Record<string, unknown> = {
        role: mode,
        email: email.trim(),
        password,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone,
        wilaya,
        commune,
        lang,
      };
      if (mode === 'doctor') {
        Object.assign(payload, {
          specialty,
          degree: degree.trim(),
          yearsExperience: Number(years) || 0,
          clinicName: clinic.trim(),
          address: address.trim(),
          price: Number(fee) || 0,
          whatsapp: whatsapp.trim() || undefined,
          bio: bio.trim(),
        });
      }
      const u = await register(payload as any);
      toast({ variant: 'success', title: t('nav.register'), description: `${u.firstName} ${u.lastName}` });
      navigate(mode === 'doctor' ? '/doctor/availability' : safeLocalRedirect(next, '/patient'), { replace: true });
    } catch (e) {
      if (e instanceof ApiError) {
        if (e.code === 'VALIDATION') setServerError(t('err.VALIDATION'));
        else setServerError(t(`err.${e.code}`) !== `err.${e.code}` ? t(`err.${e.code}`) : e.message);
      } else setServerError(t('err.INTERNAL'));
    } finally {
      setBusy(false);
    }
  };

  const totalSteps = mode === 'doctor' ? 2 : 1;

  return (
    <PageTransition>
      <div className="auth-backdrop min-h-[calc(100vh-4rem)] px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto w-full max-w-2xl"
        >
          <Card className="p-6 shadow-lift sm:p-8">
            <Link to="/" className="focus-ring mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
              <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" /> {t('auth.backToHome')}
            </Link>

            <div className="mb-6 flex items-start gap-3">
              <Logo size={42} to="/" />
              <div className="min-w-0">
                <h1 className="text-xl font-extrabold tracking-tight">
                  {mode === 'patient' ? t('auth.registerPatientTitle') : t('auth.registerDoctorTitle')}
                </h1>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {mode === 'patient' ? t('auth.registerPatientSubtitle') : t('auth.registerDoctorSubtitle')}
                </p>
              </div>
            </div>

            {mode === 'doctor' && (
              <div className="mb-6 flex gap-2">
                {['auth.stepBasics', 'auth.stepPractice'].map((skey, i) => (
                  <div key={skey} className="flex flex-1 items-center gap-2">
                    <span
                      className={cn(
                        'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                        i <= step ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                      )}
                    >
                      {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
                    </span>
                    <span className={cn('hidden text-xs font-semibold sm:block', i <= step ? 'text-primary' : 'text-muted-foreground')}>
                      {t(skey)}
                    </span>
                    {i === 0 && <span className="h-px flex-1 bg-border" />}
                  </div>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (mode === 'patient' || step === 1) {
                  if (validateBasics()) submit();
                } else {
                  if (validateBasics()) setStep(1);
                }
              }}
              className="space-y-4"
              noValidate
            >
              <AnimatePresence mode="wait">
                {(mode === 'patient' || step === 0) && (
                  <motion.div
                    key="basics"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    <Field label={t('auth.firstName')} error={errors.firstName}>
                      <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} autoComplete="given-name" placeholder="Samir" />
                    </Field>
                    <Field label={t('auth.lastName')} error={errors.lastName}>
                      <Input value={lastName} onChange={(e) => setLastName(e.target.value)} autoComplete="family-name" placeholder="Amrani" />
                    </Field>
                    <Field label={t('auth.email')} error={errors.email} className="sm:col-span-2">
                      <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.dz" />
                    </Field>
                    <Field label={t('auth.phone')} error={errors.phone}>
                      <Input value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder={t('auth.phonePlaceholder')} inputMode="tel" />
                    </Field>
                    <Field label={t('common.wilaya')} error={errors.wilaya}>
                      <Select value={wilaya || 'none'} onValueChange={(v) => { setWilaya(v === 'none' ? '' : v.replace(/^0+/, '').padStart(2, '0')); setCommune(''); }}>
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
                      </Select>
                    </Field>
                    <Field label={t('common.commune')} className="sm:col-span-2">
                      <Select value={commune || 'none'} onValueChange={(v) => setCommune(v === 'none' ? '' : v)} disabled={!wilaya}>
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
                      </Select>
                    </Field>
                    <Field label={t('auth.password')} error={errors.password} hint={t('auth.passwordHint')}>
                      <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" placeholder="••••••••" />
                    </Field>
                    <Field label={t('auth.confirmPassword')} error={errors.confirm}>
                      <Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" placeholder="••••••••" />
                    </Field>
                  </motion.div>
                )}

                {mode === 'doctor' && step === 1 && (
                  <motion.div
                    key="practice"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    <Field label={t('auth.specialtyLabel')} error={errors.specialty} className="sm:col-span-2">
                      <Select value={specialty || 'none'} onValueChange={(v) => setSpecialty(v === 'none' ? '' : v)}>
                        <SelectTrigger>
                          <SelectValue placeholder={t('doctors.allSpecialties')} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">{t('auth.specialtyLabel')}</SelectItem>
                          {SPECIALTIES.map((s) => (
                            <SelectItem key={s.id} value={s.id}>
                              {s.id}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                    <Field label={t('auth.degreeLabel')}>
                      <Input value={degree} onChange={(e) => setDegree(e.target.value)} placeholder={t('auth.degreePlaceholder')} />
                    </Field>
                    <Field label={t('auth.experienceLabel')}>
                      <Input type="number" min={0} max={60} value={years} onChange={(e) => setYears(e.target.value)} />
                    </Field>
                    <Field label={t('auth.clinicLabel')}>
                      <Input value={clinic} onChange={(e) => setClinic(e.target.value)} placeholder="Clinique El Djazair" />
                    </Field>
                    <Field label={t('auth.feeLabel')} error={errors.fee}>
                      <Input type="number" min={0} value={fee} onChange={(e) => setFee(e.target.value)} placeholder="3000" />
                    </Field>
                    <Field label={t('common.address')} className="sm:col-span-2">
                      <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="12 Rue Didouche Mourad, Alger" />
                    </Field>
                    <Field label={t('auth.whatsappLabel')}>
                      <Input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder={t('auth.phonePlaceholder')} inputMode="tel" />
                    </Field>
                    <div className="sm:col-span-2">
                      <Label>{t('auth.bioLabel')}</Label>
                      <Textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder={t('auth.bioPlaceholder')} maxLength={2000} />
                    </div>
                    <p className="flex items-start gap-2 rounded-xl bg-primary/6 p-3.5 text-xs leading-relaxed text-muted-foreground sm:col-span-2">
                      <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {t('auth.doctorNote')}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {serverError && (
                <p role="alert" className="rounded-lg bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive">
                  {serverError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-between">
                {mode === 'doctor' && step === 1 ? (
                  <Button type="button" variant="outline" size="lg" onClick={() => setStep(0)}>
                    <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" /> {t('common.back')}
                  </Button>
                ) : (
                  <Link
                    to="/login"
                    className="focus-ring inline-flex h-12 items-center justify-center rounded-xl px-4 text-sm font-semibold text-muted-foreground hover:text-primary"
                  >
                    {t('auth.haveAccount')} <span className="ms-1 font-bold text-primary">{t('auth.logIn')}</span>
                  </Link>
                )}
                <Button type="submit" size="lg" loading={busy} className="sm:min-w-[220px]">
                  {!busy && (mode === 'doctor' && step === 0 ? <ArrowRight className="h-4 w-4 rtl:-scale-x-100" /> : <UserPlus className="h-4 w-4" />)}
                  {mode === 'doctor'
                    ? step === 0
                      ? t('common.next')
                      : t('auth.createDoctor')
                    : t('auth.createPatient')}
                </Button>
              </div>
            </form>

            <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">{t('auth.terms')}</p>
          </Card>
        </motion.div>
      </div>
    </PageTransition>
  );
}

function Field({
  label,
  error,
  hint,
  className,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <Label className="mb-0">{label}</Label>
        {hint && <span className="text-[11px] text-muted-foreground">{hint}</span>}
      </div>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="pt-1 text-xs font-medium text-destructive">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
