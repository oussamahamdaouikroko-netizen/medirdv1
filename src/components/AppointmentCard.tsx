import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin, MessageCircle, User, CheckCircle2 } from 'lucide-react';
import { cn, formatDateTime } from '@/lib/utils';
import { useI18n } from '@/i18n';
import { AvatarUser, StatusBadge } from './shared';
import { Badge } from './ui/primitives';
import { Button } from './ui/primitives';

export interface AppointmentVM {
  id: number;
  startTime: string;
  endTime: string;
  status: string;
  type?: string;
  reason?: string;
  price?: number;
  paymentMethod?: string;
  requestedStartTime?: string | null;
  doctor?: { id: number; firstName: string; lastName: string; specialty?: string; clinicName?: string; wilaya?: string; whatsapp?: string };
  patient?: { id: number; firstName: string; lastName: string; phone?: string; wilaya?: string };
}

export function AppointmentCard({
  appt,
  viewer,
  actions,
  index = 0,
  whatsappHref,
  className,
}: {
  appt: AppointmentVM;
  viewer: 'patient' | 'doctor';
  actions?: React.ReactNode;
  index?: number;
  whatsappHref?: string;
  className?: string;
}) {
  const { t, lang } = useI18n();
  const who = viewer === 'patient' ? appt.doctor : appt.patient;
  const name =
    viewer === 'patient'
      ? `Dr. ${appt.doctor?.firstName} ${appt.doctor?.lastName}`
      : `${appt.patient?.firstName} ${appt.patient?.lastName}`;

  const timeLabel = formatDateTime(appt.startTime, lang);
  const dayLabel = formatDateTime(appt.startTime, lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: undefined, minute: undefined });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
      className={cn(
        'group relative flex flex-col gap-4 rounded-2xl border bg-card p-4 shadow-soft transition-all hover:shadow-card sm:flex-row sm:items-center',
        appt.status === 'cancelled' && 'opacity-65',
        className,
      )}
    >
      {/* Date rail */}
      <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-start sm:gap-0.5 sm:border-e sm:pe-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-12 sm:w-14">
          <CalendarDays className="h-5 w-5" />
        </div>
        <div className="sm:mt-2 sm:text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{timeLabel.split(' ').slice(-1)}</p>
          <p className="text-[13px] font-bold leading-tight sm:text-sm">{dayLabel}</p>
        </div>
      </div>

      {/* Who */}
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <AvatarUser first={who?.firstName} last={who?.lastName} size={42} />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {viewer === 'patient' ? appt.doctor?.specialty : appt.patient?.phone || t('role.patient')}
            {viewer === 'patient' && appt.doctor?.clinicName ? ` · ${appt.doctor.clinicName}` : ''}
          </p>
          {appt.reason && (
            <p className="mt-1 line-clamp-1 rounded-md bg-muted/70 px-2 py-0.5 text-[11px] text-muted-foreground" title={appt.reason}>
              {appt.reason}
            </p>
          )}
        </div>
      </div>

      {/* Status + actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-col sm:items-end">
        <StatusBadge status={appt.status} label={t(`status.${appt.status}`)} />
        {appt.status === 'reschedule_requested' && appt.requestedStartTime && (
          <p className="text-[11px] font-medium text-turquoise-700 dark:text-turquoise-300">
            ⏩ {t('doctor.requestedNewTime', { time: formatDateTime(appt.requestedStartTime, lang) })}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold text-turquoise-700 transition-colors hover:bg-turquoise-500/10 dark:text-turquoise-300"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          )}
          {actions}
        </div>
      </div>
    </motion.div>
  );
}

export function AppointmentSkeleton({ i = 0 }: { i?: number }) {
  return (
    <div className="flex animate-pulse items-center gap-4 rounded-2xl border bg-card p-4" style={{ animationDelay: `${i * 80}ms` }}>
      <div className="skeleton h-12 w-16 rounded-xl" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-4 w-40 rounded" />
        <div className="skeleton h-3 w-56 rounded" />
      </div>
      <div className="skeleton h-7 w-24 rounded-full" />
    </div>
  );
}

export function WhatsAppLink(doctor: { firstName: string; lastName: string; whatsapp?: string | null; specialty?: string }, appt?: { startTime: string; id?: number }, message?: string) {
  if (!doctor.whatsapp) return undefined;
  const clean = doctor.whatsapp.replace(/[^\d]/g, '');
  const intl = clean.startsWith('0') ? '213' + clean.slice(1) : clean;
  const text =
    message ||
    `Bonjour Dr. ${doctor.lastName}, je vous contacte au sujet de mon rendez-vous Medirdv${
      appt ? ` du ${appt.startTime.replace('T', ' ')}` : ''
    }.`;
  return `https://wa.me/${intl}?text=${encodeURIComponent(text)}`;
}

export function BookingConfirmationAnimation({ dateLabel, doctorName }: { dateLabel: string; doctorName: string }) {
  const { t } = useI18n();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center px-4 py-10 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.15 }}
        className="relative mb-6"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-success/30" />
        <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-success/12 text-success">
          <CheckCircle2 className="h-10 w-10" strokeWidth={1.8} />
        </span>
      </motion.div>
      <motion.h3
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="text-xl font-bold"
      >
        {t('booking.successTitle')}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground"
      >
        {t('booking.successDesc', { doctor: doctorName, date: dateLabel })}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="mt-4"
      >
        <Badge variant="warning">{t('booking.successStatus')}</Badge>
      </motion.div>
    </motion.div>
  );
}
