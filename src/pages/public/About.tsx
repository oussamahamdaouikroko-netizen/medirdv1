import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, HeartHandshake, Lightbulb, Lock, Smile, Target, Telescope } from 'lucide-react';
import { useI18n } from '@/i18n';
import { PageTransition, SectionHeading, CountUp } from '@/components/shared';
import { Button } from '@/components/ui/primitives';
import { COMMUNES, WILAYAS } from '@/data/algeria';

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
};

export default function About() {
  const { t, lang } = useI18n();
  const numberLocale = lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-DZ' : 'en-GB';
  const currencySuffix = lang === 'ar' ? ' دج' : ' DZD';

  const values = [
    { icon: HeartHandshake, title: 'about.value1Title', desc: 'about.value1Desc' },
    { icon: Target, title: 'about.value2Title', desc: 'about.value2Desc' },
    { icon: Lock, title: 'about.value3Title', desc: 'about.value3Desc' },
    { icon: Smile, title: 'about.value4Title', desc: 'about.value4Desc' },
  ];

  const numbers = [
    { value: WILAYAS.length, suffix: '', label: 'home.heroStat1' },
    { value: COMMUNES.length, suffix: '', label: 'home.heroStat2' },
    { value: 3, suffix: '', label: 'home.heroStat3' },
    { value: 0, suffix: currencySuffix, label: 'home.heroStat4' },
  ];

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div className="auth-backdrop absolute inset-0 -z-10" aria-hidden />
        <div className="container-page py-14 text-center sm:py-20">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-bold text-primary"
          >
            <Telescope className="h-3.5 w-3.5" /> {t('nav.about')}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl"
          >
            {t('about.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mx-auto mt-4 max-w-2xl text-muted-foreground sm:text-lg"
          >
            {t('about.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="py-14 sm:py-20">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {[
            { icon: Target, title: 'about.missionTitle', text: 'about.missionText', delay: 0 },
            { icon: Telescope, title: 'about.visionTitle', text: 'about.visionText', delay: 0.1 },
          ].map((b) => (
            <motion.div key={b.title} {...fadeUp} transition={{ delay: b.delay }} className="rounded-2xl border bg-card p-7 shadow-soft">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <b.icon className="h-5.5 w-5.5" size={22} />
              </span>
              <h2 className="text-lg font-bold">{t(b.title)}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(b.text)}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="border-y bg-card/50 py-14 sm:py-20">
        <div className="container-page">
          <SectionHeading title={t('about.teamTitle')} subtitle={t('about.teamText')} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...fadeUp}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border bg-card p-6 shadow-soft"
              >
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/12 to-turquoise-500/12 text-primary">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="text-sm font-bold">{t(v.title)}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{t(v.desc)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-14 sm:py-20">
        <div className="container-page">
          <SectionHeading title={t('about.numbersTitle')} />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {numbers.map((n, i) => (
              <motion.div
                key={n.label}
                {...fadeUp}
                transition={{ delay: i * 0.07 }}
                className="rounded-2xl border bg-card p-6 text-center shadow-soft"
              >
                <p className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
                  <CountUp value={n.value} format={(count) => count.toLocaleString(numberLocale)} /> {n.suffix}
                </p>
                <p className="mt-2 text-xs font-semibold text-muted-foreground sm:text-sm">{t(n.label)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16 sm:pb-24">
        <div className="container-page">
          <motion.div
            {...fadeUp}
            className="flex flex-col items-center gap-5 rounded-3xl border bg-gradient-to-br from-primary/8 to-turquoise-500/8 p-8 text-center sm:p-12"
          >
            <Lightbulb className="h-8 w-8 text-primary" />
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t('about.ctaTitle')}</h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/register/doctor">
                <Button size="lg">
                  {t('about.ctaDoctor')} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
                </Button>
              </Link>
              <Link
                to="/doctors"
                className="focus-ring inline-flex h-12 items-center justify-center rounded-xl border bg-card px-7 text-sm font-bold shadow-soft transition-colors hover:border-primary/40 hover:text-primary"
              >
                {t('about.ctaPatient')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
