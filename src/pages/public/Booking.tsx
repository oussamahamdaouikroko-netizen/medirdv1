import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  Check,
  Clock,
  CreditCard,
  Info,
  Loader2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { useI18n } from '@/i18n';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/lib/toast';
import { PageTransition, AvatarUser, SpecialtyIcon } from '@/components/shared';
import { BookingConfirmationAnimation, WhatsAppLink } from '@/components/AppointmentCard';
import { Button, Card, CardContent, CardHeader, CardTitle, Label, Textarea, Badge } from '@/components/ui/primitives';
import { DateStrip, upcomingDays } from '@/components/Calendar';
import { SPECIALTIES } from '@/data/specialties';
import { cn, formatDate, formatDZD, nowDZ } from '@/lib/utils';
import { Link as RouterLink } from 'react-router-dom';

interface Slot {
  start: string;
  end: string;
  startIso: string;
  endIso: string;
  available: boolean;
  taken: boolean;
  past: boolean;
}
interface DaySlots {
  date: string;
  slots: Slot[];
  availableCount: number;
}

const STEPS = ['booking.step1', 'booking.step2', 'booking.step3', 'booking.step4'] as const;

export default function Booking() {
  const { doctorId } = useParams();
  const { t, lang } = useI18n();
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [doctor, setDoctor] = useState<any>(null);
  const [days, setDays] = useState<DaySlots[]>([]);
  const [date, setDate] = useState<string>(nowDZ().date);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [reason, setReason] = useState('');
  const [type, setType] = useState('consultation');
  const [payment, setPayment] = useState<'cash' | 'baridimob'>('cash');
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const id = Number(doctorId);

  useEffect(() => {
    api
      .get<any>(`/doctors/${id}`)
      .then((p) => setDoctor(p.doctor))
      .catch(() => setError('NOT_FOUND'));
    api
      .get<{ days: DaySlots[] }>(`/doctors/${id}/slots?days=30`)
      .then((r) => setDays(r.days))
      .catch(() => {});
  }, [id]);

  const currentDay = useMemo(() => days.find((d) => d.date === date) || null, [days, date]);
  const availableDates = useMemo(() => days.filter((d) => d.availableCount > 0).map((d) => d.date), [days]);
  const morning = currentDay?.slots.filter((s) => s.start < '12:00') || [];
  const afternoon = currentDay?.slots.filter((s) => s.start >= '12:00') || [];

  // Preselect first available date
  useEffect(() => {
    if (availableDates.length && !availableDates.includes(date)) setDate(availableDates[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [availableDates]);

  useEffect(() => {
    setSlot(null);
  }, [date]);

  useEffect(() => {
    if (doctor && !doctor.acceptsBaridiMob && payment === 'baridimob') setPayment('cash');
  }, [doctor, payment]);

  const doBook = async () => {
    if (!slot) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await api.post<{ appointment: any }>('/appointments', {
        doctorId: id,
        startTime: slot.startIso,
        reason: reason.trim(),
        type,
        paymentMethod: payment,
      });
      setCreated(res.appointment);
      setStep(3);
      toast({ variant: 'success', title: t('booking.successTitle') });
    } catch (e) {
      const msg = e instanceof ApiError ? t(`err.${e.code}`) === `err.${e.code}` ? e.message : t(`err.${e.code}`) : t('err.INTERNAL');
      setError(msg);
      toast({ variant: 'error', title: t('common.error'), description: msg });
    } finally {
      setSubmitting(false);
    }
  };

  if (error === 'NOT_FOUND') {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold">{t('common.notFoundPage')}</h1>
        <Link to="/doctors" className="mt-4 inline-block text-primary hover:underline">
          {t('doctors.title')}
        </Link>
      </div>
    );
  }

  /* Auth gate */
  if (!authLoading && (!user || user.role !== 'patient')) {
    return (
      <PageTransition>
        <div className="container-page flex min-h-[60vh] items-center justify-center py-12">
          <Card className="max-w-md p-8 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <UserRound className="h-6 w-6" />
            </span>
            <h1 className="mt-4 text-xl font-bold">{t('booking.loginRequired')}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{t('booking.loginRequiredDesc')}</p>
            <div className="mt-6 flex flex-col gap-2.5">
              <Link to={`/login?next=/book/${id}`} className="focus-ring inline-flex h-11 items-center justify-center rounded-xl bg-primary font-semibold text-primary-foreground shadow-soft hover:bg-primary/90">
                {t('nav.login')}
              </Link>
              <Link to={`/register/patient?next=/book/${id}`} className="focus-ring inline-flex h-11 items-center justify-center rounded-xl border font-semibold hover:bg-muted">
                {t('nav.register')}
              </Link>
              <Link to="/doctors" className="mt-1 text-sm font-medium text-muted-foreground hover:text-primary">
                ← {t('doctors.title')}
              </Link>
            </div>
          </Card>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="container-page py-8 sm:py-10">
        {/* Stepper */}
        <div className="mb-8 flex items-center justify-center gap-0 overflow-x-auto">
          {STEPS.map((skey, i) => (
            <div key={skey} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5">
                <motion.span
                  animate={{
                    backgroundColor: i <= step ? 'hsl(var(--primary))' : 'hsl(var(--muted))',
                    color: i <= step ? 'hsl(var(--primary-foreground))' : 'hsl(var(--muted-foreground))',
                    scale: i === step ? 1.08 : 1,
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold"
                >
                  {i < step ? <Check className="h-4 w-4" /> : i + 1}
                </motion.span>
                <span className={cn('hidden whitespace-nowrap px-1 text-[11px] font-semibold sm:block', i <= step ? 'text-primary' : 'text-muted-foreground')}>
                  {t(skey)}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className="mx-1.5 mb-5 h-0.5 w-8 overflow-hidden rounded-full bg-muted sm:mx-3 sm:w-16">
                  <motion.div
                    initial={false}
                    animate={{ width: i < step ? '100%' : '0%' }}
                    transition={{ duration: 0.35 }}
                    className="h-full bg-primary"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          {/* Main panel */}
          <div>
            <AnimatePresence mode="wait">
              {/* ── Step 1: time ─────────────────────────────────────── */}
              {step === 0 && (
                <motion.div key="s0" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CalendarPlus className="h-4.5 w-4.5 text-primary" size={18} /> {t('booking.selectDate')}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <DateStrip days={availableDates.length ? availableDates : upcomingDays(10)} selected={date} onSelect={setDate} statusOf={(d) => days.find((x) => x.date === d)?.availableCount ?? 0} />

                      <div className="mt-6">
                        <h3 className="mb-3 flex items-center gap-2 text-sm font-bold">
                          <Clock className="h-4 w-4 text-primary" /> {t('booking.selectTime')}
                        </h3>
                        {!currentDay || currentDay.slots.length === 0 ? (
                          <p className="rounded-xl bg-muted/70 p-6 text-center text-sm text-muted-foreground">
                            {t('booking.noSlotsDesc')}
                          </p>
                        ) : (
                          <div className="space-y-5">
                            {[
                              { label: t('booking.morning'), slots: morning },
                              { label: t('booking.afternoon'), slots: afternoon },
                            ]
                              .filter((g) => g.slots.length > 0)
                              .map((group) => (
                                <div key={group.label}>
                                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/70">{group.label}</p>
                                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                                    {group.slots.map((s, i) => (
                                      <motion.button
                                        key={s.startIso}
                                        initial={{ opacity: 0, scale: 0.92 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.015 }}
                                        whileTap={s.available ? { scale: 0.94 } : undefined}
                                        disabled={!s.available}
                                        onClick={() => setSlot(s)}
                                        className={cn(
                                          'focus-ring rounded-lg border py-2.5 text-sm font-semibold transition-all',
                                          s.available
                                            ? slot?.startIso === s.startIso
                                              ? 'border-primary bg-primary text-primary-foreground shadow-soft'
                                              : 'bg-card hover:border-primary/50 hover:bg-primary/5'
                                            : 'cursor-not-allowed border-transparent bg-muted/60 text-muted-foreground/45 line-through',
                                        )}
                                      >
                                        {s.start}
                                      </motion.button>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            {currentDay.slots.length > 0 && currentDay.availableCount === 0 && (
                              <p className="rounded-xl bg-warning/10 p-4 text-center text-sm font-medium text-warning">{t('booking.noSlots')}</p>
                            )}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                  <div className="mt-5 flex justify-end">
                    <Button size="lg" disabled={!slot} onClick={() => setStep(1)}>
                      {t('common.next')} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* ── Step 2: details ─────────────────────────────────── */}
              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('booking.step2')}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-5">
                      <div>
                        <Label>{t('booking.typeLabel')}</Label>
                        <div className="grid grid-cols-3 gap-2">
                          {(['consultation', 'follow_up', 'emergency'] as const).map((ty) => (
                            <button
                              key={ty}
                              type="button"
                              onClick={() => setType(ty)}
                              className={cn(
                                'focus-ring rounded-xl border px-3 py-3 text-sm font-semibold transition-all',
                                type === ty ? 'border-primary bg-primary/8 text-primary shadow-soft' : 'bg-card hover:border-primary/40',
                              )}
                            >
                              {t(`booking.type${ty === 'follow_up' ? 'FollowUp' : ty === 'emergency' ? 'Emergency' : 'Consultation'}`)}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="reason">{t('booking.reasonLabel')}</Label>
                        <Textarea
                          id="reason"
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                          placeholder={t('booking.reasonPlaceholder')}
                          maxLength={1000}
                        />
                      </div>

                      <div>
                        <Label>{t('booking.paymentLabel')}</Label>
                        <div className="grid gap-2 sm:grid-cols-2">
                          <PayOption
                            active={payment === 'cash'}
                            onClick={() => setPayment('cash')}
                            icon={<CreditCard className="h-4.5 w-4.5" size={18} />}
                            title={t('booking.payCash')}
                            desc={t('booking.cashNote')}
                          />
                          <PayOption
                            active={payment === 'baridimob'}
                            onClick={() => doctor?.acceptsBaridiMob && setPayment('baridimob')}
                            disabled={!doctor?.acceptsBaridiMob}
                            icon={<ShieldCheck className="h-4.5 w-4.5" size={18} />}
                            title={t('booking.payBaridiMob')}
                            desc={doctor?.acceptsBaridiMob ? t('booking.baridimobNote') : t('err.PAYMENT_UNAVAILABLE')}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <div className="mt-5 flex justify-between">
                    <Button variant="outline" size="lg" onClick={() => setStep(0)}>
                      <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" /> {t('common.back')}
                    </Button>
                    <Button size="lg" onClick={() => setStep(2)}>
                      {t('common.next')} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* ── Step 3: confirm ─────────────────────────────────── */}
              {step === 2 && slot && (
                <motion.div key="s2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('booking.summary')}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <SummaryRow label={t('ui.viewDoctor')} value={`Dr. ${doctor?.firstName} ${doctor?.lastName} · ${doctor?.specialty}`} />
                      <SummaryRow label={t('booking.clinicLabel')} value={doctor?.clinicName || doctor?.address || '—'} />
                      <SummaryRow label={t('common.date')} value={formatDate(date, lang)} />
                      <SummaryRow label={t('common.time')} value={`${slot.start} – ${slot.end}`} />
                      <SummaryRow label={t('booking.typeLabel')} value={t(`booking.type${type === 'follow_up' ? 'FollowUp' : type === 'emergency' ? 'Emergency' : 'Consultation'}`)} />
                      {reason.trim() && <SummaryRow label={t('booking.reasonLabel')} value={reason.trim()} />}
                      <SummaryRow label={t('booking.paymentLabel')} value={payment === 'cash' ? t('booking.payCash') : t('booking.payBaridiMob')} />
                      <div className="!mt-4 flex items-center justify-between rounded-xl bg-primary/8 p-4">
                        <span className="text-sm font-semibold text-muted-foreground">{t('booking.total')}</span>
                        <span className="text-xl font-extrabold text-primary">{formatDZD(doctor?.price ?? 0, lang)}</span>
                      </div>
                      {error && (
                        <p className="rounded-lg bg-destructive/10 px-3 py-2.5 text-sm font-medium text-destructive" role="alert">
                          {error}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                  <div className="mt-5 flex justify-between">
                    <Button variant="outline" size="lg" onClick={() => setStep(1)}>
                      <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" /> {t('common.back')}
                    </Button>
                    <Button size="lg" loading={submitting} onClick={doBook}>
                      {!submitting && <Check className="h-4 w-4" />} {submitting ? t('booking.confirming') : t('booking.confirmCta')}
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* ── Step 4: success ─────────────────────────────────── */}
              {step === 3 && created && (
                <motion.div key="s3" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
                  <Card>
                    <BookingConfirmationAnimation
                      dateLabel={`${formatDate(created.startTime, lang)} · ${created.startTime.slice(11, 16)}`}
                      doctorName={`Dr. ${doctor?.firstName} ${doctor?.lastName}`}
                    />
                    <div className="flex flex-col gap-2.5 border-t p-6 pt-5 sm:flex-row sm:justify-center">
                      <Button onClick={() => navigate('/patient/appointments')}>{t('booking.goToAppointments')}</Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setStep(0);
                          setSlot(null);
                          setReason('');
                          setCreated(null);
                        }}
                      >
                        {t('booking.bookAnother')}
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Summary sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className="overflow-hidden">
              <div className="flex items-center gap-3.5 border-b bg-gradient-to-r from-primary/8 to-turquoise-500/8 p-5">
                <AvatarUser first={doctor?.firstName} last={doctor?.lastName} size={48} />
                <div className="min-w-0">
                  <p className="truncate font-bold">Dr. {doctor?.firstName} {doctor?.lastName}</p>
                  <p className="flex items-center gap-1.5 truncate text-xs font-medium text-turquoise-700 dark:text-turquoise-300">
                    <SpecialtyIcon name={SPECIALTIES.find((s) => s.id === doctor?.specialty)?.icon || 'stethoscope'} className="h-3.5 w-3.5" />
                    {doctor?.specialty}
                  </p>
                </div>
              </div>
              <div className="space-y-3 p-5 text-sm">
                {slot ? (
                  <>
                    <div className="flex items-center gap-2.5 text-muted-foreground">
                      <CalendarPlus className="h-4 w-4 shrink-0 text-primary" />
                      <span className="font-medium text-foreground">{formatDate(date, lang)}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-muted-foreground">
                      <Clock className="h-4 w-4 shrink-0 text-primary" />
                      <span className="font-medium text-foreground">{slot.start} – {slot.end}</span>
                    </div>
                  </>
                ) : (
                  <p className="flex items-center gap-2 rounded-lg bg-muted/70 p-3 text-muted-foreground">
                    <Info className="h-4 w-4" /> {t('booking.selectTime')}
                  </p>
                )}
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate">{doctor?.clinicName || doctor?.address || '—'}</span>
                </div>
                <div className="flex items-center justify-between border-t pt-3">
                  <span className="text-muted-foreground">{t('booking.fee')}</span>
                  <span className="font-extrabold text-primary">{formatDZD(doctor?.price ?? 0, lang)}</span>
                </div>
                {doctor?.verified && (
                  <Badge variant="success" className="w-full justify-center py-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" /> {t('profile.verifiedBadge')}
                  </Badge>
                )}
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </PageTransition>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-lg bg-muted/50 px-3.5 py-2.5 text-sm">
      <span className="shrink-0 font-medium text-muted-foreground">{label}</span>
      <span className="text-end font-semibold">{value}</span>
    </div>
  );
}

function PayOption({
  active,
  onClick,
  disabled,
  icon,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'focus-ring relative rounded-xl border p-3.5 text-start transition-all',
        active ? 'border-primary bg-primary/8 shadow-soft' : 'bg-card hover:border-primary/40',
        disabled && 'cursor-not-allowed opacity-50 hover:border-input',
      )}
    >
      <span className="flex items-center gap-2 text-sm font-bold">
        <span className={active ? 'text-primary' : 'text-muted-foreground'}>{icon}</span>
        {title}
        {active && (
          <motion.span layoutId="pay-check" className="ms-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Check className="h-3 w-3" strokeWidth={3} />
          </motion.span>
        )}
      </span>
      <span className="mt-1 block text-[11px] leading-snug text-muted-foreground">{desc}</span>
    </button>
  );
}
