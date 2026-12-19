import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Search,
  ArrowRight,
  ShieldCheck,
  CalendarClock,
  Wallet,
  Languages,
  ChevronRight,
  Sparkles,
  HeartPulse,
  Users,
  MapPin,
  BadgeCheck,
} from 'lucide-react';
import { useI18n } from '@/i18n';
import { api } from '@/lib/api';
import { COMMUNES, WILAYAS } from '@/data/algeria';
import { SPECIALTIES } from '@/data/specialties';
import { DoctorCard, type DoctorCardData } from '@/components/DoctorCard';
import { SectionHeading, CountUp, SpecialtyIcon, PageTransition } from '@/components/shared';
import { Button } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
};

export default function Home() {
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [wilaya, setWilaya] = useState('');
  const [doctors, setDoctors] = useState<DoctorCardData[]>([]);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 420], [0, 70]);

  useEffect(() => {
    api
      .get<{ items: DoctorCardData[] }>('/doctors?verified=1&limit=6&sort=rating')
      .then((d) => setDoctors(d.items))
      .catch(() => setDoctors([]));
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (wilaya) params.set('wilaya', wilaya);
    navigate(`/doctors?${params.toString()}`);
  };

  const numberLocale = lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-DZ' : 'en-GB';
  const currencySuffix = lang === 'ar' ? ' دج' : ' DZD';

  const stats = [
    { icon: MapPin, value: WILAYAS.length, suffix: '', key: 'home.heroStat1' },
    { icon: MapPin, value: COMMUNES.length, suffix: '', key: 'home.heroStat2' },
    { icon: Languages, value: 3, suffix: '', key: 'home.heroStat3' },
    { icon: Wallet, value: 0, suffix: currencySuffix, key: 'home.heroStat4' },
  ];

  const steps = [
    { icon: Search, title: 'home.step1Title', desc: 'home.step1Desc' },
    { icon: CalendarClock, title: 'home.step2Title', desc: 'home.step2Desc' },
    { icon: BadgeCheck, title: 'home.step3Title', desc: 'home.step3Desc' },
  ];

  const trust = [
    { icon: Languages, text: 'home.trust1' },
    { icon: MapPin, text: 'home.trust2' },
    { icon: Wallet, text: 'home.trust3' },
    { icon: HeartPulse, text: 'home.trust4' },
  ];

  const highlights = [
    { icon: ShieldCheck, title: 'home.feature1Title', desc: 'home.feature1Desc' },
    { icon: CalendarClock, title: 'home.feature2Title', desc: 'home.feature2Desc' },
    { icon: Languages, title: 'home.feature3Title', desc: 'home.feature3Desc' },
  ];

  return (
    <PageTransition>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="auth-backdrop absolute inset-0 -z-10" aria-hidden />
        <div
          className="absolute -top-32 end-[-10%] -z-10 h-[480px] w-[480px] rounded-full bg-turquoise-400/15 blur-3xl"
          aria-hidden
        />
        <motion.div style={{ y: heroY }} className="container-page grid items-center gap-12 pb-16 pt-14 lg:grid-cols-2 lg:pb-24 lg:pt-20">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-bold text-primary"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t('home.badge')}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.55 }}
              className="mt-5 text-[2.4rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
            >
              {t('home.title1')}{' '}
              <span className="text-gradient">{t('home.title2')}</span>
              <br />
              {t('home.title3')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.55 }}
              className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-lg"
            >
              {t('home.subtitle')}
            </motion.p>

            {/* Search card */}
            <motion.form
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26, duration: 0.55 }}
              onSubmit={submitSearch}
              className="mt-8 rounded-2xl border bg-card p-2 shadow-card"
            >
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder={t('home.searchPlaceholder')}
                    aria-label={t('common.search')}
                    className="focus-ring h-12 w-full rounded-xl border-0 bg-transparent ps-10 pe-3 text-sm outline-none placeholder:text-muted-foreground/70"
                  />
                </div>
                <select
                  value={wilaya}
                  onChange={(e) => setWilaya(e.target.value)}
                  aria-label={t('doctors.wilaya')}
                  className="focus-ring h-12 rounded-xl border-0 bg-muted/70 px-3 text-sm font-medium outline-none sm:w-48"
                >
                  <option value="">{t('home.searchWilaya')}</option>
                  {WILAYAS.map((w) => (
                    <option key={w.code} value={w.code}>
                      {lang === 'ar' ? w.ar : lang === 'fr' ? w.fr : w.fr}
                    </option>
                  ))}
                </select>
                <Button type="submit" size="lg" className="h-12 shrink-0 rounded-xl px-7">
                  {t('home.searchCta')}
                </Button>
              </div>
            </motion.form>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.key}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                >
                  <s.icon className="mb-1 h-4 w-4 text-turquoise-600 dark:text-turquoise-400" />
                  <p className="text-xl font-extrabold tracking-tight sm:text-2xl">
                    <CountUp value={s.value} format={(n) => n.toLocaleString(numberLocale)} />
                    {s.suffix}
                  </p>
                  <p className="text-[11px] font-medium text-muted-foreground sm:text-xs">{t(s.key)}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="relative mx-auto hidden w-full max-w-lg lg:block"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-500/20 to-turquoise-400/20 blur-2xl" aria-hidden />
            <div className="relative overflow-hidden rounded-[1.75rem] border shadow-lift">
              <img
                src="/hero.jpg"
                alt="Doctor ready to welcome a patient"
                className="aspect-[4/4.4] w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-5 pt-14">
                <div className="flex items-center gap-3 rounded-xl bg-white/95 p-3 shadow-lift backdrop-blur">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/12 text-success">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-gray-900">{t('home.heroDoctor2')}</p>
                    <p className="flex items-center gap-1 truncate text-[11px] text-gray-500">
                      <CalendarClock className="h-3 w-3" /> {t('home.heroDoctor1')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* floating chip */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="absolute -start-8 top-16 rounded-xl border bg-card p-3 shadow-lift"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <CalendarClock className="h-4.5 w-4.5" size={18} />
                </span>
                <div>
                  <p className="text-[11px] font-bold leading-tight">{t('doctors.availableToday')}</p>
                  <p className="text-[10px] text-muted-foreground">09:00 – 16:00</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Specialties ──────────────────────────────────────────────── */}
      <section className="border-t bg-card/50 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading title={t('home.specialtiesTitle')} subtitle={t('home.specialtiesSubtitle')} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {SPECIALTIES.slice(0, 12).map((s, i) => (
              <motion.button
                key={s.id}
                {...fadeUp}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                whileHover={{ y: -5 }}
                onClick={() => navigate(`/doctors?specialty=${encodeURIComponent(s.id)}`)}
                className="focus-ring group flex flex-col items-center gap-2.5 rounded-2xl border bg-card p-4 shadow-soft transition-colors hover:border-primary/40"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8 text-primary transition-all group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <SpecialtyIcon name={s.icon} className="h-5 w-5" />
                </span>
                <span className="text-center text-[12px] font-semibold leading-tight">{s.id}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading badge="✦" title={t('home.howTitle')} subtitle={t('home.howSubtitle')} />
          <div className="relative grid gap-6 md:grid-cols-3">
            <div className="absolute inset-x-16 top-12 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block" aria-hidden />
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                {...fadeUp}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="relative flex flex-col items-center rounded-2xl border bg-card p-7 text-center shadow-soft"
              >
                <span className="absolute -top-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground shadow-soft">
                  {i + 1}
                </span>
                <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/12 to-turquoise-500/12 text-primary">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="text-base font-bold">{t(s.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(s.desc)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Top doctors ──────────────────────────────────────────────── */}
      <section className="border-t bg-card/50 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading title={t('home.topDoctorsTitle')} subtitle={t('home.topDoctorsSubtitle')} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.length === 0
              ? Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-[240px] animate-pulse rounded-2xl border bg-card" />
                ))
              : doctors.slice(0, 6).map((d, i) => <DoctorCard key={d.id} doctor={d} index={i} />)}
          </div>
          <motion.div {...fadeUp} className="mt-9 text-center">
            <Link
              to="/doctors"
              className="focus-ring inline-flex h-11 items-center gap-2 rounded-xl border bg-card px-6 text-sm font-bold shadow-soft transition-all hover:border-primary/40 hover:text-primary"
            >
              {t('common.viewAll')}
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Trust ────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <motion.div {...fadeUp}>
            <div className="overflow-hidden rounded-[1.5rem] border shadow-card">
              <img src="/about.jpg" alt="Modern clinic reception" className="aspect-[16/11] w-full object-cover" loading="lazy" />
            </div>
          </motion.div>
          <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
            <span className="mb-3 inline-block rounded-full bg-turquoise-500/12 px-3 py-1 text-xs font-bold text-turquoise-700 dark:text-turquoise-300">
              {t('home.trustTitle')}
            </span>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t('about.title')}
            </h2>
            <ul className="mt-6 space-y-3.5">
              {trust.map((tr, i) => (
                <motion.li
                  key={tr.text}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 rounded-xl border bg-card p-3.5 shadow-soft"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <tr.icon className="h-4.5 w-4.5" size={18} />
                  </span>
                  <span className="pt-1.5 text-sm font-medium">{t(tr.text)}</span>
                </motion.li>
              ))}
            </ul>
            <Link to="/about" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
              {t('nav.about')} <ChevronRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Product highlights ─────────────────────────────────────── */}
      <section className="border-t bg-card/50 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading title={t('home.featuresTitle')} subtitle={t('home.featuresSubtitle')} />
          <div className="grid gap-5 md:grid-cols-3">
            {highlights.map((item, i) => (
              <motion.article
                key={item.title}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border bg-card p-6 shadow-soft"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold">{t(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(item.desc)}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── For doctors ──────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-turquoise-600 p-8 text-white shadow-lift sm:p-12"
          >
            <div className="absolute -end-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" aria-hidden />
            <div className="absolute -bottom-20 end-32 h-56 w-56 rounded-full bg-turquoise-300/20 blur-2xl" aria-hidden />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                  <Users className="h-3.5 w-3.5" /> Medirdv Pro
                </span>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">{t('home.forDoctorsTitle')}</h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">{t('home.forDoctorsDesc')}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  to="/register/doctor"
                  className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-brand-700 shadow-soft transition-transform hover:scale-[1.02]"
                >
                  {t('home.forDoctorsCta')}
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
                </Link>
                <Link
                  to="/doctors"
                  className="focus-ring inline-flex h-12 items-center justify-center rounded-xl border border-white/40 px-6 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  {t('home.ctaPrimary')}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section className="border-t bg-card/50 py-16 sm:py-24">
        <div className="container-page text-center">
          <motion.h2 {...fadeUp} className="mx-auto max-w-2xl text-2xl font-extrabold tracking-tight sm:text-4xl">
            {t('home.ctaTitle')}
          </motion.h2>
          <motion.p {...fadeUp} transition={{ delay: 0.08 }} className="mx-auto mt-4 max-w-xl text-muted-foreground">
            {t('home.ctaSubtitle')}
          </motion.p>
          <motion.div {...fadeUp} transition={{ delay: 0.16 }} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" onClick={() => navigate('/doctors')} className="sm:w-auto">
              <Search className="h-4 w-4" /> {t('home.ctaPrimary')}
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/register/doctor')} className="sm:w-auto">
              {t('home.ctaSecondary')}
            </Button>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
