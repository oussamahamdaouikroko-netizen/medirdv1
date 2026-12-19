import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BadgeCheck,
  CalendarPlus,
  Clock,
  GraduationCap,
  MapPin,
  MessageCircle,
  Star,
  Wallet,
  Languages,
  Building2,
  Sparkles,
} from 'lucide-react';
import { useI18n } from '@/i18n';
import { api } from '@/lib/api';
import { AvatarUser, PageTransition, EmptyState, ErrorState, SpecialtyIcon } from '@/components/shared';
import { Badge, Button, Skeleton } from '@/components/ui/primitives';
import { SPECIALTIES } from '@/data/specialties';
import { cn, formatDateTime } from '@/lib/utils';
import { WhatsAppLink } from '@/components/AppointmentCard';

interface Review {
  id: number;
  rating: number;
  comment: string;
  created_at: string;
  patientName: string;
}
interface Profile {
  doctor: any;
  bio: string;
  whatsapp?: string | null;
  clinicName: string;
  address: string;
  degree: string;
  yearsExperience: number;
  acceptsCash: boolean;
  acceptsBaridiMob: boolean;
  joinedAt: string;
  reviews: Review[];
  workingHours: { weekday: number; start: string; end: string; slotMinutes: number }[];
  nextAvailable: { date: string; count: number; first: string | null } | null;
}

const DAY_KEYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

export default function DoctorProfile() {
  const { id } = useParams();
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api
      .get<Profile>(`/doctors/${id}`)
      .then(setProfile)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="container-page py-10">
        <div className="h-40 animate-pulse rounded-2xl bg-muted" />
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="h-72 animate-pulse rounded-2xl bg-muted lg:col-span-2" />
          <div className="h-72 animate-pulse rounded-2xl bg-muted" />
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="container-page py-16">
        <ErrorState title={t('ui.errorTitle')} description={error || undefined} onRetry={() => navigate(0)} />
      </div>
    );
  }

  const d = profile.doctor;
  const spec = SPECIALTIES.find((s) => s.id === d.specialty);
  const wa = WhatsAppLink({ firstName: d.firstName, lastName: d.lastName, whatsapp: profile.whatsapp, specialty: d.specialty });

  return (
    <PageTransition>
      {/* Cover header */}
      <div className="border-b bg-gradient-to-br from-brand-700 via-brand-600 to-turquoise-600 text-white">
        <div className="container-page py-8 sm:py-12">
          <Link
            to="/doctors"
            className="focus-ring mb-6 inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" /> {t('doctors.title')}
          </Link>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <AvatarUser first={d.firstName} last={d.lastName} src={d.avatarUrl} size={92} ring className="shadow-lift" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Dr. {d.firstName} {d.lastName}
                </h1>
                {d.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-2.5 py-1 text-[11px] font-bold">
                    <BadgeCheck className="h-3.5 w-3.5" /> {t('profile.verifiedBadge')}
                  </span>
                )}
              </div>
              <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-white/90">
                <SpecialtyIcon name={spec?.icon || 'stethoscope'} className="h-4 w-4" />
                {d.specialty}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] text-white/80">
                <span className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-warning text-warning" /> {d.rating?.toFixed(1)} ({t('doctors.reviews', { count: d.reviewsCount })}
                  )
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4" /> {t('doctors.experience', { years: d.yearsExperience })}
                </span>
                {profile.clinicName && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" /> {profile.clinicName}
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2.5 sm:items-end">
              <div className="rounded-xl bg-white/15 px-4 py-2.5 text-center backdrop-blur">
                <p className="text-[11px] font-medium text-white/75">{t('profile.consultationFee')}</p>
                <p className="text-lg font-extrabold">
                  {d.price?.toLocaleString('en-GB')} {lang === 'en' ? 'DZD' : lang === 'ar' ? 'دج' : 'DA'}
                </p>
              </div>
              <div className="flex gap-2">
                {wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex h-11 items-center gap-2 rounded-xl border border-white/40 px-4 text-sm font-bold text-white transition-colors hover:bg-white/10"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span className="hidden sm:inline">WhatsApp</span>
                  </a>
                )}
                <Button
                  size="lg"
                  disabled={!d.verified}
                  onClick={() => navigate(`/book/${d.id}`)}
                  className="h-11 bg-white text-brand-700 shadow-soft hover:bg-white/90 hover:text-brand-800"
                >
                  <CalendarPlus className="h-4 w-4" />
                  {t('profile.bookNow')}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Body */}
      <div className="container-page grid gap-6 py-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* About */}
          <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="mb-3 flex items-center gap-2 text-base font-bold">
              <Sparkles className="h-4 w-4 text-primary" /> {t('profile.aboutDoctor')}
            </h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{profile.bio || '—'}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {profile.degree && (
                <InfoPill icon={GraduationCap} label={t('profile.education')} value={profile.degree} />
              )}
              <InfoPill icon={Building2} label={t('profile.clinic')} value={profile.clinicName || t('profile.notListed')} />
              <InfoPill icon={MapPin} label={t('common.address')} value={profile.address || t('profile.notListed')} />
              <InfoPill
                icon={Languages}
                label={t('profile.speaks')}
                value={((): string => {
                  try {
                    const langs = JSON.parse(d.languages);
                    const names: Record<string, string> = { fr: 'Français', ar: 'العربية', en: 'English' };
                    return langs.map((x: string) => names[x] || x).join(', ');
                  } catch {
                    return 'Français, العربية';
                  }
                })()}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1.5 text-xs font-semibold">
                <Wallet className="h-3.5 w-3.5 text-success" /> {t('profile.payments')}:
                {profile.acceptsCash && <Badge variant="success">{t('profile.cash')}</Badge>}
                {profile.acceptsBaridiMob && <Badge variant="secondary">{t('profile.baridimob')}</Badge>}
              </span>
            </div>
          </motion.section>

          {/* Reviews */}
          <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="mb-4 text-base font-bold">{t('profile.patientReviews')}</h2>
            {profile.reviews.length === 0 ? (
              <EmptyState title={t('profile.noReviews')} description={t('profile.noReviewsDesc')} />
            ) : (
              <ul className="space-y-3">
                {profile.reviews.map((r, i) => (
                  <motion.li
                    key={r.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="rounded-xl border bg-background/60 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <AvatarUser first={r.patientName?.split(' ')[0]} last={r.patientName?.split(' ')[1]} size={34} />
                        <span className="text-sm font-bold">{r.patientName}</span>
                      </div>
                      <span className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star
                            key={s}
                            className={cn('h-3.5 w-3.5', s < r.rating ? 'fill-warning text-warning' : 'text-muted-foreground/30')}
                          />
                        ))}
                      </span>
                    </div>
                    {r.comment && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.comment}</p>}
                    <p className="mt-1.5 text-[11px] text-muted-foreground/70">{formatDateTime(r.created_at, lang)}</p>
                  </motion.li>
                ))}
              </ul>
            )}
          </motion.section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="mb-4 flex items-center gap-2 text-base font-bold">
              <Clock className="h-4 w-4 text-primary" /> {t('profile.workingDays')}
            </h2>
            <ul className="space-y-2">
              {[1, 2, 3, 4, 5, 6, 0].map((wd) => {
                const h = profile.workingHours.find((x) => x.weekday === wd);
                return (
                  <li key={wd} className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-2 text-[13px]">
                    <span className="font-medium">{t(`doctor.${DAY_KEYS[wd]}`)}</span>
                    <span className={cn('font-semibold', h ? 'text-foreground' : 'text-muted-foreground/60')}>
                      {h ? `${h.start} – ${h.end}` : t('profile.closed')}
                    </span>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {profile.nextAvailable && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 }}
              className="rounded-2xl border border-success/30 bg-success/8 p-6 shadow-soft"
            >
              <p className="flex items-center gap-2 text-sm font-bold text-success">
                <CalendarPlus className="h-4 w-4" /> {t('doctors.nextAvailable')}
              </p>
              <p className="mt-2 text-xl font-extrabold">{formatDateTime(profile.nextAvailable.date, lang, { weekday: 'long' })}</p>
              {profile.nextAvailable.first && (
                <p className="text-sm text-muted-foreground">à partir de {profile.nextAvailable.first}</p>
              )}
              <Button className="mt-4 w-full" onClick={() => navigate(`/book/${d.id}`)}>
                {t('profile.bookNow')}
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

function InfoPill({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-muted/60 p-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="truncate text-[13px] font-medium" title={value}>
          {value}
        </p>
      </div>
    </div>
  );
}
