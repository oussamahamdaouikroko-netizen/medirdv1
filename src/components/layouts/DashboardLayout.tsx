import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  CalendarCheck,
  CalendarPlus,
  History,
  Heart,
  UserRound,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  Stethoscope,
  CalendarDays,
  Users,
  ClipboardList,
  Clock,
  Wallet,
  ShieldCheck,
  BarChart3,
  SlidersHorizontal,
  Inbox,
  ExternalLink,
  type LucideIcon,
} from 'lucide-react';
import { useI18n } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { Logo } from '../Logo';
import { LangSwitcher, NotificationBell, ThemeToggle } from '../widgets';
import { AvatarUser } from '../shared';
import { cn } from '@/lib/utils';

interface NavItem {
  to: string;
  labelKey: string;
  icon: LucideIcon;
  end?: boolean;
}
interface NavSection {
  titleKey: string;
  items: NavItem[];
}

const NAV: Record<'patient' | 'doctor' | 'admin', NavSection[]> = {
  patient: [
    {
      titleKey: 'side.main',
      items: [
        { to: '/patient', labelKey: 'patient.overview', icon: LayoutDashboard, end: true },
        { to: '/patient/appointments', labelKey: 'side.myAppointments', icon: CalendarCheck },
        { to: '/patient/book', labelKey: 'side.book', icon: CalendarPlus },
        { to: '/patient/history', labelKey: 'side.history', icon: History },
        { to: '/patient/favorites', labelKey: 'side.favorites', icon: Heart },
      ],
    },
    {
      titleKey: 'side.account',
      items: [
        { to: '/patient/profile', labelKey: 'side.personalProfile', icon: UserRound },
        { to: '/patient/notifications', labelKey: 'side.notifications', icon: Bell },
        { to: '/patient/settings', labelKey: 'side.settings', icon: Settings },
      ],
    },
  ],
  doctor: [
    {
      titleKey: 'side.main',
      items: [
        { to: '/doctor', labelKey: 'doctor.overview', icon: LayoutDashboard, end: true },
        { to: '/doctor/today', labelKey: 'side.todayAppointments', icon: CalendarCheck },
        { to: '/doctor/calendar', labelKey: 'side.calendar', icon: CalendarDays },
        { to: '/doctor/appointments', labelKey: 'side.appointmentManagement', icon: ClipboardList },
      ],
    },
    {
      titleKey: 'side.management',
      items: [
        { to: '/doctor/patients', labelKey: 'side.patientManagement', icon: Users },
        { to: '/doctor/availability', labelKey: 'side.availability', icon: Clock },
        { to: '/doctor/revenue', labelKey: 'side.revenueStats', icon: Wallet },
      ],
    },
    {
      titleKey: 'side.account',
      items: [
        { to: '/doctor/settings', labelKey: 'side.accountSettings', icon: Settings },
        { to: '/doctor/notifications', labelKey: 'side.notifications', icon: Bell },
      ],
    },
  ],
  admin: [
    {
      titleKey: 'side.main',
      items: [
        { to: '/admin', labelKey: 'side.platformOverview', icon: LayoutDashboard, end: true },
        { to: '/admin/appointments', labelKey: 'side.appointmentMonitoring', icon: ClipboardList },
        { to: '/admin/reports', labelKey: 'side.reports', icon: BarChart3 },
      ],
    },
    {
      titleKey: 'side.management',
      items: [
        { to: '/admin/doctors', labelKey: 'side.doctorsManagement', icon: Stethoscope },
        { to: '/admin/patients', labelKey: 'side.patientsManagement', icon: Users },
        { to: '/admin/verification', labelKey: 'side.verification', icon: ShieldCheck },
        { to: '/admin/settings', labelKey: 'side.platformSettings', icon: SlidersHorizontal },
      ],
    },
  ],
};

const HOME: Record<string, string> = { patient: '/patient', doctor: '/doctor', admin: '/admin' };

export function DashboardLayout({ role }: { role: 'patient' | 'doctor' | 'admin' }) {
  const { t } = useI18n();
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('medirdv.sidebar') === '1');

  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);
  useEffect(() => localStorage.setItem('medirdv.sidebar', collapsed ? '1' : '0'), [collapsed]);

  const sections = NAV[role];
  const isDoctorPending = role === 'doctor' && user && (user as any).doctorVerified === false;

  const SidebarNav = ({ mobile }: { mobile?: boolean }) => (
    <div className="flex h-full flex-col">
      <div className={cn('flex h-16 shrink-0 items-center justify-between border-b px-4', collapsed && !mobile && 'justify-center px-2')}>
        <Logo size={30} wordmarkClass={collapsed && !mobile ? 'hidden' : undefined} />
        {mobile && (
          <button onClick={() => setMobileOpen(false)} className="focus-ring rounded-lg p-2 hover:bg-muted" aria-label={t('nav.closeMenu')}>
            <X className="h-5 w-5" />
          </button>
        )}
        {!mobile && (
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="focus-ring hidden rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground lg:flex"
            aria-label="collapse"
          >
            <ChevronLeft className={cn('h-4 w-4 transition-transform', collapsed && 'rotate-180')} />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {sections.map((section) => (
          <div key={section.titleKey}>
            {!collapsed || mobile ? (
              <p className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/60">
                {t(section.titleKey)}
              </p>
            ) : (
              <div className="mx-3 mb-2 h-px bg-border" />
            )}
            <ul className="space-y-1">
              {section.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    title={collapsed && !mobile ? t(item.labelKey) : undefined}
                    className={({ isActive }) =>
                      cn(
                        'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'text-primary'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                        collapsed && !mobile && 'justify-center px-0',
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.span
                            layoutId={`side-pill-${mobile ? 'm' : 'd'}`}
                            className="absolute inset-0 -z-0 rounded-xl bg-primary/10"
                            transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                          />
                        )}
                        <item.icon className={cn('relative z-10 h-[18px] w-[18px] shrink-0 transition-transform group-hover:scale-105', isActive && 'text-primary')} />
                        {!collapsed && <span className="relative z-10 truncate">{t(item.labelKey)}</span>}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t p-3">
        <Link
          to="/"
          className={cn(
            'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
            collapsed && !mobile && 'justify-center px-0',
          )}
        >
          <ExternalLink className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && <span>{t('side.backToSite')}</span>}
        </Link>
        <button
          onClick={async () => {
            await logout();
            navigate('/login');
          }}
          className={cn(
            'mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive',
            collapsed && !mobile && 'justify-center px-0',
          )}
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && <span>{t('common.logout')}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          'sticky top-0 hidden h-screen shrink-0 border-e bg-card/70 backdrop-blur-sm transition-[width] duration-300 lg:block',
          collapsed ? 'w-[76px]' : 'w-[248px]',
        )}
      >
        <SidebarNav />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 38 }}
              className="fixed inset-y-0 start-0 z-50 w-[80vw] max-w-[280px] border-e bg-card shadow-lift lg:hidden"
            >
              <SidebarNav mobile />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b bg-background/80 px-4 backdrop-blur-lg sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              onClick={() => setMobileOpen(true)}
              className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted lg:hidden"
              aria-label={t('nav.openMenu')}
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link to={HOME[role]} className="focus-ring rounded-lg lg:hidden">
              <Logo size={30} wordmarkClass="hidden" />
            </Link>
            <div className="hidden min-w-0 sm:block">
              <p className="truncate text-sm font-semibold">{user ? `${user.firstName} ${user.lastName}` : ''}</p>
              <p className="truncate text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                {t(`role.${role}`)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <LangSwitcher />
            <ThemeToggle />
            <NotificationBell />
            <div className="ms-1 flex items-center gap-2.5 rounded-xl border bg-card px-2 py-1.5 shadow-soft">
              <AvatarUser first={user?.firstName} last={user?.lastName} size={30} />
              <div className="hidden min-w-0 leading-tight sm:block">
                <p className="truncate text-xs font-bold">{user?.firstName} {user?.lastName}</p>
                <p className="truncate text-[10px] text-muted-foreground">{user?.email}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
