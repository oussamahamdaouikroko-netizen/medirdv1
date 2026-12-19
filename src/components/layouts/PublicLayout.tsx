import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight, LayoutDashboard, LogOut } from 'lucide-react';
import { useI18n } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { Logo } from '../Logo';
import { LangSwitcher, ThemeToggle } from '../widgets';
import { cn } from '@/lib/utils';
import { api } from '@/lib/api';

const NAV = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/doctors', key: 'nav.findDoctor', end: false },
  { to: '/about', key: 'nav.about', end: false },
  { to: '/faq', key: 'nav.faq', end: false },
  { to: '/contact', key: 'nav.contact', end: false },
];

function dashboardPath(role: string) {
  return role === 'admin' ? '/admin' : role === 'doctor' ? '/doctor' : '/patient';
}

export function PublicLayout() {
  const { t } = useI18n();
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [maintenance, setMaintenance] = useState(false);
  const [supportEmail, setSupportEmail] = useState('support@medirdv.dz');

  useEffect(() => {
    let active = true;
    api.get<{ maintenance: boolean; platformName: string; supportEmail: string }>('/platform').then((r) => {
      if (!active) return;
      setMaintenance(r.maintenance);
      setSupportEmail(r.supportEmail);
      document.title = `${r.platformName} — Doctor Appointments`;
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <div className="flex min-h-screen flex-col">
      {maintenance && <div role="status" className="bg-warning/15 px-4 py-2 text-center text-xs font-semibold text-warning">{t('maintenance.notice')}</div>}
      <a
        href="#main"
        className="focus-ring sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        {t('nav.skipToContent')}
      </a>

      <header
        className={cn(
          'sticky top-0 z-40 transition-all duration-300',
          scrolled ? 'glass border-b shadow-soft' : 'border-b border-transparent bg-background/60 backdrop-blur-sm',
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Logo size={34} />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {t(item.key)}
                    {isActive && (
                      <motion.span
                        layoutId="public-nav-pill"
                        className="absolute inset-0 -z-10 rounded-lg bg-primary/10"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <LangSwitcher />
            <ThemeToggle />
            {user ? (
              <Link
                to={dashboardPath(user.role)}
                className="focus-ring ms-1 hidden h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:bg-primary/90 hover:shadow-glow sm:inline-flex"
              >
                <LayoutDashboard className="h-4 w-4" />
                {t('common.dashboard')}
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="focus-ring hidden h-9 items-center rounded-lg px-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/register/patient"
                  className="focus-ring hidden h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:bg-primary/90 hover:shadow-glow sm:inline-flex"
                >
                  {t('nav.register')}
                  <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </Link>
              </>
            )}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label={t('nav.openMenu')}
              className="focus-ring ms-1 flex h-9 w-9 items-center justify-center rounded-lg text-foreground hover:bg-muted lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 38 }}
              className="fixed inset-y-0 end-0 z-50 flex w-[82vw] max-w-sm flex-col border-s bg-card shadow-lift lg:hidden"
            >
              <div className="flex h-16 items-center justify-between border-b px-5">
                <Logo size={30} onClick={() => setMobileOpen(false)} />
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label={t('nav.closeMenu')}
                  className="focus-ring rounded-lg p-2 hover:bg-muted"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 space-y-1 overflow-y-auto p-4">
                {NAV.map((item, i) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        cn(
                          'block rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors',
                          isActive ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted',
                        )
                      }
                    >
                      {t(item.key)}
                    </NavLink>
                  </motion.div>
                ))}
                <div className="my-3 h-px bg-border" />
                {user ? (
                  <div className="space-y-1">
                    <Link to={dashboardPath(user.role)} className="block rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground">
                      {t('common.dashboard')}
                    </Link>
                    <button
                      onClick={() => logout()}
                      className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-muted-foreground hover:bg-muted"
                    >
                      <LogOut className="h-4 w-4" /> {t('common.logout')}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link to="/login" className="block rounded-xl border px-4 py-3 text-center text-sm font-semibold hover:bg-muted">
                      {t('nav.login')}
                    </Link>
                    <Link to="/register/patient" className="block rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground">
                      {t('nav.register')}
                    </Link>
                  </div>
                )}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <PublicFooter supportEmail={supportEmail} />
    </div>
  );
}

function PublicFooter({ supportEmail }: { supportEmail: string }) {
  const { t, lang, setLang } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="border-t bg-card/60">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo size={32} />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{t('footer.tagline')}</p>
          <div className="mt-4 flex items-center gap-2">
            <button
              onClick={() => setLang('fr')}
              className={cn('focus-ring rounded-md px-2 py-1 text-xs font-semibold', lang === 'fr' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground')}
            >
              FR
            </button>
            <button
              onClick={() => setLang('ar')}
              className={cn('focus-ring rounded-md px-2 py-1 text-xs font-semibold', lang === 'ar' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground')}
            >
              العربية
            </button>
            <button
              onClick={() => setLang('en')}
              className={cn('focus-ring rounded-md px-2 py-1 text-xs font-semibold', lang === 'en' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground')}
            >
              EN
            </button>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-muted-foreground/80">{t('footer.product')}</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/doctors" className="text-muted-foreground transition-colors hover:text-primary">{t('nav.findDoctor')}</Link></li>
            <li><Link to="/register/patient" className="text-muted-foreground transition-colors hover:text-primary">{t('nav.register')}</Link></li>
            <li><Link to="/faq" className="text-muted-foreground transition-colors hover:text-primary">{t('nav.faq')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-muted-foreground/80">{t('footer.company')}</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/about" className="text-muted-foreground transition-colors hover:text-primary">{t('nav.about')}</Link></li>
            <li><Link to="/register/doctor" className="text-muted-foreground transition-colors hover:text-primary">{t('footer.forDoctors')}</Link></li>
            <li><Link to="/contact" className="text-muted-foreground transition-colors hover:text-primary">{t('nav.contact')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-muted-foreground/80">{t('footer.support')}</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href={`mailto:${supportEmail}`} className="text-muted-foreground transition-colors hover:text-primary">{supportEmail}</a></li>
            <li><span className="text-muted-foreground">{t('contact.hours')}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <span>{t('footer.rights', { year })}</span>
          <span>🇩🇿 {t('footer.madeIn')}</span>
        </div>
      </div>
    </footer>
  );
}
