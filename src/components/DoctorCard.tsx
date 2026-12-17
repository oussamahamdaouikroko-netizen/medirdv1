import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BadgeCheck, Heart, MapPin, Star, Clock, ShieldCheck } from 'lucide-react';
import { cn, formatDZD } from '@/lib/utils';
import { useI18n } from '@/i18n';
import { AvatarUser } from './shared';
import { Badge, Button } from './ui/primitives';

export interface DoctorCardData {
  id: number;
  firstName: string;
  lastName: string;
  specialty: string;
  wilaya?: string | null;
  commune?: string | null;
  clinicName?: string;
  price: number;
  rating: number;
  reviewsCount: number;
  yearsExperience: number;
  verified: boolean;
  avatarUrl?: string | null;
}

export function DoctorCard({
  doctor,
  index = 0,
  favorite,
  onToggleFavorite,
  nextAvailable,
  className,
}: {
  doctor: DoctorCardData;
  index?: number;
  favorite?: boolean;
  onToggleFavorite?: (id: number) => void;
  nextAvailable?: { date: string; first: string | null } | null;
  className?: string;
}) {
  const { t, lang } = useI18n();
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.4), ease: [0.22, 1, 0.36, 1] }}
      className={cn('card-hover group relative flex flex-col rounded-2xl border bg-card p-5 shadow-soft', className)}
    >
      {onToggleFavorite && (
        <button
          type="button"
          aria-label="favorite"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleFavorite(doctor.id);
          }}
          className={cn(
            'focus-ring absolute end-3.5 top-3.5 z-10 rounded-full p-2 transition-all',
            favorite ? 'text-destructive' : 'text-muted-foreground/50 hover:text-destructive',
          )}
        >
          <motion.span animate={favorite ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={{ duration: 0.35 }}>
            <Heart className="h-4.5 w-4.5" size={18} fill={favorite ? 'currentColor' : 'none'} />
          </motion.span>
        </button>
      )}

      <Link to={`/doctors/${doctor.id}`} className="focus-ring rounded-lg">
        <div className="flex items-start gap-3.5">
          <AvatarUser first={doctor.firstName} last={doctor.lastName} src={doctor.avatarUrl} size={52} className="shadow-soft" />
          <div className="min-w-0 flex-1 pe-6">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate text-[15px] font-bold leading-tight">
                Dr. {doctor.firstName} {doctor.lastName}
              </h3>
              {doctor.verified && <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-label={t('profile.verifiedBadge')} />}
            </div>
            <p className="mt-0.5 truncate text-[13px] font-medium text-turquoise-700 dark:text-turquoise-300">
              {doctor.specialty}
            </p>
            {doctor.clinicName && (
              <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted-foreground">
                <MapPin className="h-3 w-3 shrink-0" />
                {doctor.clinicName}
                {doctor.wilaya ? ` · ${doctor.wilaya}` : ''}
              </p>
            )}
          </div>
        </div>
      </Link>

      <div className="mt-4 flex items-center justify-between gap-2 border-t pt-3.5">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1 font-semibold text-foreground">
            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
            {doctor.rating.toFixed(1)}
            <span className="font-normal text-muted-foreground">({doctor.reviewsCount})</span>
          </span>
          <span className="hidden sm:inline">{t('doctors.experience', { years: doctor.yearsExperience })}</span>
        </div>
        <span className="text-sm font-bold text-primary">{formatDZD(doctor.price, lang)}</span>
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-2">
        {nextAvailable ? (
          <span className="flex items-center gap-1.5 rounded-lg bg-success/10 px-2.5 py-1.5 text-xs font-semibold text-success">
            <Clock className="h-3.5 w-3.5" />
            {t('doctors.nextAvailable')}: {nextAvailable.first ?? nextAvailable.date}
          </span>
        ) : (
          <span className="rounded-lg bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground">
            {t('profile.closed')}
          </span>
        )}
        <Link
          to={`/doctors/${doctor.id}`}
          className="focus-ring inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-soft transition-all hover:bg-primary/90 hover:shadow-glow active:scale-[0.98]"
        >
          {t('doctors.book')}
        </Link>
      </div>
    </motion.div>
  );
}
