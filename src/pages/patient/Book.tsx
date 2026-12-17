import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Sparkles, ArrowRight } from 'lucide-react';
import { useI18n } from '@/i18n';
import { api } from '@/lib/api';
import { WILAYAS } from '@/data/algeria';
import { SPECIALTIES } from '@/data/specialties';
import { PageTransition } from '@/components/shared';
import { DoctorCard, type DoctorCardData } from '@/components/DoctorCard';
import { PageHeader, Button } from '@/components/ui/primitives';
import { Select as OverlaySelect, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/overlays';
import { cn } from '@/lib/utils';

export function PatientBook() {
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [wilaya, setWilaya] = useState('');
  const [doctors, setDoctors] = useState<DoctorCardData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const h = setTimeout(() => {
      const qs = new URLSearchParams({ q, specialty, wilaya, verified: '1', limit: '9', sort: 'rating' });
      api
        .get<{ items: DoctorCardData[] }>(`/doctors?${qs}`)
        .then((r) => !cancelled && setDoctors(r.items))
        .catch(() => {})
        .finally(() => !cancelled && setLoading(false));
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(h);
    };
  }, [q, specialty, wilaya]);

  return (
    <PageTransition>
      <PageHeader title={t('side.book')} description={t('doctors.subtitle')} />

      {/* Filters */}
      <div className="mb-6 grid gap-3 rounded-2xl border bg-card p-4 shadow-soft sm:grid-cols-[1.5fr_1fr_1fr]">
        <div className="relative">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('doctors.searchPlaceholder')}
            className="focus-ring h-10 w-full rounded-lg border border-input bg-card ps-9 text-sm outline-none"
          />
        </div>
        <OverlaySelect value={specialty || 'all'} onValueChange={(v) => setSpecialty(v === 'all' ? '' : v)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('doctors.allSpecialties')}</SelectItem>
            {SPECIALTIES.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                {s.id}
              </SelectItem>
            ))}
          </SelectContent>
        </OverlaySelect>
        <OverlaySelect value={wilaya || 'all'} onValueChange={(v) => setWilaya(v === 'all' ? '' : v)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('doctors.allWilayas')}</SelectItem>
            {WILAYAS.map((w) => (
              <SelectItem key={w.code} value={w.code}>
                {w.code} — {lang === 'ar' ? w.ar : w.fr}
              </SelectItem>
            ))}
          </SelectContent>
        </OverlaySelect>
      </div>

      {/* Specialty chips */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          onClick={() => setSpecialty('')}
          className={cn(
            'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all',
            !specialty ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:border-primary/40',
          )}
        >
          {t('doctors.allSpecialties')}
        </button>
        {SPECIALTIES.slice(0, 10).map((s) => (
          <button
            key={s.id}
            onClick={() => setSpecialty(s.id)}
            className={cn(
              'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all',
              specialty === s.id ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:border-primary/40',
            )}
          >
            {s.id}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-56 animate-pulse rounded-2xl border bg-card" />
          ))}
        </div>
      ) : doctors.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-10 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-muted-foreground/50" />
          <p className="mt-3 font-semibold">{t('doctors.noResultsTitle')}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t('doctors.noResultsDesc')}</p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((d, i) => (
            <div key={d.id} className="relative">
              <DoctorCard doctor={d} index={i} />
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 flex justify-center">
        <Link to="/doctors" className="focus-ring inline-flex items-center gap-2 rounded-xl border bg-card px-6 py-3 text-sm font-bold shadow-soft hover:border-primary/40 hover:text-primary">
          {t('common.viewAll')} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
        </Link>
      </div>
    </PageTransition>
  );
}
