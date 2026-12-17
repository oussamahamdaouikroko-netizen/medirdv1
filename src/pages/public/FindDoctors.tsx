import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, ShieldCheck } from 'lucide-react';
import { useI18n } from '@/i18n';
import { api } from '@/lib/api';
import { WILAYAS } from '@/data/algeria';
import { SPECIALTIES } from '@/data/specialties';
import { DoctorCard, type DoctorCardData } from '@/components/DoctorCard';
import { PageTransition, EmptyState, ErrorState } from '@/components/shared';
import { Button, Label, Badge } from '@/components/ui/primitives';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch } from '@/components/ui/overlays';

interface SlotSummary {
  date: string;
  count: number;
  first: string | null;
}

export default function FindDoctors() {
  const { t, lang } = useI18n();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const [specialty, setSpecialty] = useState(params.get('specialty') || '');
  const [wilaya, setWilaya] = useState(params.get('wilaya') || '');
  const [sort, setSort] = useState(params.get('sort') || 'rating');
  const [verifiedOnly, setVerifiedOnly] = useState(params.get('verified') === '1');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const [data, setData] = useState<{ items: DoctorCardData[]; total: number; pages: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [availability, setAvailability] = useState<Record<number, SlotSummary | null>>({});

  const hasFilters = q || specialty || wilaya || verifiedOnly || sort !== 'rating';

  useEffect(() => {
    const next = new URLSearchParams();
    if (q) next.set('q', q);
    if (specialty) next.set('specialty', specialty);
    if (wilaya) next.set('wilaya', wilaya);
    if (sort && sort !== 'rating') next.set('sort', sort);
    if (verifiedOnly) next.set('verified', '1');
    setParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, specialty, wilaya, sort, verifiedOnly]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    const handle = setTimeout(() => {
      const qs = new URLSearchParams({ q, specialty, wilaya, sort, verified: verifiedOnly ? '1' : '', page: String(page), limit: '12' });
      api
        .get<{ items: DoctorCardData[]; total: number; pages: number }>(`/doctors?${qs}`)
        .then((res) => {
          if (cancelled) return;
          setData(res);
          // fetch next-available summaries for the first page
          const map: Record<number, SlotSummary | null> = {};
          res.items.slice(0, 6).forEach((d) => (map[d.id] = null));
          setAvailability(map);
          res.items.slice(0, 6).forEach((d) => {
            api
              .get<{ nextAvailable: SlotSummary | null }>(`/doctors/${d.id}`)
              .then((p) => !cancelled && setAvailability((m) => ({ ...m, [d.id]: p.nextAvailable })))
              .catch(() => {});
          });
        })
        .catch((e) => !cancelled && setError(e.message))
        .finally(() => !cancelled && setLoading(false));
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(handle);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, specialty, wilaya, sort, verifiedOnly, page]);

  const reset = () => {
    setQ('');
    setSpecialty('');
    setWilaya('');
    setSort('rating');
    setVerifiedOnly(false);
    setPage(1);
  };

  return (
    <PageTransition>
      {/* Header */}
      <div className="border-b bg-gradient-to-b from-primary/8 to-transparent">
        <div className="container-page py-10 sm:py-14">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t('doctors.title')}</h1>
            <p className="mt-2 max-w-xl text-muted-foreground">{t('doctors.subtitle')}</p>
          </motion.div>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-6 flex flex-col gap-2.5 rounded-2xl border bg-card p-2.5 shadow-card sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                placeholder={t('doctors.searchPlaceholder')}
                className="focus-ring h-11 w-full rounded-xl border-0 bg-transparent ps-10 text-sm outline-none"
              />
            </div>
            <Button
              variant={showFilters || hasFilters ? 'default' : 'outline'}
              onClick={() => setShowFilters((s) => !s)}
              className="shrink-0"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {t('common.filters')}
              {hasFilters && <Badge className="ms-1 bg-white/20 text-white">•</Badge>}
            </Button>
          </motion.div>

          {/* Filter panel */}
          <AnimatePresence initial={false}>
            {(showFilters || hasFilters) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-3 grid gap-3 rounded-2xl border bg-card p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <Label>{t('doctors.specialty')}</Label>
                    <Select
                      value={specialty || 'all'}
                      onValueChange={(v) => {
                        setSpecialty(v === 'all' ? '' : v);
                        setPage(1);
                      }}
                    >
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
                    </Select>
                  </div>
                  <div>
                    <Label>{t('doctors.wilaya')}</Label>
                    <Select
                      value={wilaya || 'all'}
                      onValueChange={(v) => {
                        setWilaya(v === 'all' ? '' : v);
                        setPage(1);
                      }}
                    >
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
                    </Select>
                  </div>
                  <div>
                    <Label>{t('doctors.sort')}</Label>
                    <Select value={sort} onValueChange={(v) => { setSort(v); setPage(1); }}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rating">{t('doctors.sortRating')}</SelectItem>
                        <SelectItem value="price_asc">{t('doctors.sortPriceAsc')}</SelectItem>
                        <SelectItem value="price_desc">{t('doctors.sortPriceDesc')}</SelectItem>
                        <SelectItem value="experience">{t('doctors.sortExperience')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-end pb-1">
                    <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
                      <Switch
                        checked={verifiedOnly}
                        onCheckedChange={(v) => {
                          setVerifiedOnly(v);
                          setPage(1);
                        }}
                      />
                      <span className="flex items-center gap-1">
                        <ShieldCheck className="h-4 w-4 text-primary" />
                        {t('doctors.verifiedOnly')}
                      </span>
                    </label>
                  </div>
                  {hasFilters && (
                    <div className="sm:col-span-2 lg:col-span-4">
                      <button onClick={reset} className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline">
                        <X className="h-3.5 w-3.5" /> {t('doctors.resetFilters')}
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Results */}
      <div className="container-page py-8 sm:py-10">
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground" aria-live="polite">
            {data && !loading ? t('doctors.resultsCount', { count: data.total }) : '…'}
          </p>
        </div>

        {error ? (
          <ErrorState title={t('ui.errorTitle')} description={error} onRetry={() => setPage((p) => p)} />
        ) : loading && !data ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-[250px] animate-pulse rounded-2xl border bg-card" style={{ animationDelay: `${i * 70}ms` }} />
            ))}
          </div>
        ) : data && data.items.length === 0 ? (
          <EmptyState
            icon="doctor"
            title={t('doctors.noResultsTitle')}
            description={t('doctors.noResultsDesc')}
            action={
              <Button variant="outline" onClick={reset}>
                {t('doctors.resetFilters')}
              </Button>
            }
          />
        ) : (
          <>
            <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {data?.items.map((d, i) => (
                  <DoctorCard
                    key={d.id}
                    doctor={d}
                    index={i}
                    nextAvailable={availability[d.id] ? { date: availability[d.id]!.date, first: availability[d.id]!.first } : undefined}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {data && data.pages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                  {t('common.previous')}
                </Button>
                <span className="px-3 text-sm font-medium text-muted-foreground">
                  {t('common.page')} {page} {t('common.of')} {data.pages}
                </span>
                <Button variant="outline" size="sm" disabled={page >= data.pages} onClick={() => setPage((p) => p + 1)}>
                  {t('common.next')}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </PageTransition>
  );
}
