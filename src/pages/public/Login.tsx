import { useState } from 'react';
import { Link, useNavigate, useSearchParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, LogIn, Mail, Lock, ArrowLeft } from 'lucide-react';
import { useI18n } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/lib/toast';
import { ApiError } from '@/lib/api';
import { Logo } from '@/components/Logo';
import { PageTransition } from '@/components/shared';
import { Button, Input, Label, Card } from '@/components/ui/primitives';
import { cn, safeLocalRedirect } from '@/lib/utils';

const DEMOS = import.meta.env.DEV ? [
  { key: 'auth.demoPatient', email: 'patient@medirdv.dz', password: 'Patient123!', role: 'patient' },
  { key: 'auth.demoDoctor', email: 'amina.belkacem@medirdv.dz', password: 'Doctor123!', role: 'doctor' },
  { key: 'auth.demoAdmin', email: 'admin@medirdv.dz', password: 'Admin123!', role: 'admin' },
] : [];

export default function Login() {
  const { t } = useI18n();
  const { user, login } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = params.get('next');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (user) {
    const home = user.role === 'admin' ? '/admin' : user.role === 'doctor' ? '/doctor' : '/patient';
    return <Navigate to={safeLocalRedirect(next, home)} replace />;
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const u = await login(email.trim(), password);
      toast({ variant: 'success', title: t('auth.loginTitle'), description: `${u.firstName} ${u.lastName}` });
      const home = u.role === 'admin' ? '/admin' : u.role === 'doctor' ? '/doctor' : '/patient';
      navigate(safeLocalRedirect(next, home), { replace: true });
    } catch (e2) {
      const msg = e2 instanceof ApiError ? (t(`err.${e2.code}`) !== `err.${e2.code}` ? t(`err.${e2.code}`) : e2.message) : t('err.INTERNAL');
      setError(msg);
    } finally {
      setBusy(false);
    }
  };

  const useDemo = (d: (typeof DEMOS)[number]) => {
    setEmail(d.email);
    setPassword(d.password);
  };

  return (
    <PageTransition>
      <div className="auth-backdrop flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-md"
        >
          <Card className="p-7 shadow-lift sm:p-8">
            <Link to="/" className="focus-ring mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
              <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" /> {t('auth.backToHome')}
            </Link>
            <div className="mb-6 flex items-center gap-3">
              <Logo size={40} to="/" />
              <div>
                <h1 className="text-xl font-extrabold tracking-tight">{t('auth.loginTitle')}</h1>
                <p className="text-sm text-muted-foreground">{t('auth.loginSubtitle')}</p>
              </div>
            </div>

            <form onSubmit={submit} className="space-y-4" noValidate>
              <div>
                <Label htmlFor="email">{t('auth.email')}</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.dz"
                    className="ps-9"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="password">{t('auth.password')}</Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="password"
                    type={show ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="ps-9 pe-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShow((s) => !s)}
                    aria-label="toggle password"
                    className="focus-ring absolute end-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground hover:text-foreground"
                  >
                    {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="rounded-lg bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive"
                >
                  {error}
                </motion.p>
              )}

              <Button type="submit" size="lg" loading={busy} className="w-full">
                {!busy && <LogIn className="h-4 w-4" />} {t('nav.login')}
              </Button>
            </form>

            <p className="mt-5 text-center text-sm text-muted-foreground">
              {t('auth.noAccount')}{' '}
              <Link to="/register/patient" className="font-bold text-primary hover:underline">
                {t('auth.signUpFree')}
              </Link>
            </p>

            {/* Sample credentials are compiled/rendered only in local development. */}
            {DEMOS.length > 0 && (
              <div className="mt-6 rounded-xl border bg-muted/50 p-3.5">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{t('auth.demoTitle')}</p>
                <div className="space-y-1.5">
                  {DEMOS.map((d) => (
                    <button
                      key={d.email}
                      type="button"
                      onClick={() => useDemo(d)}
                      className="focus-ring flex w-full items-center justify-between gap-2 rounded-lg bg-card px-3 py-2 text-start shadow-sm transition-all hover:shadow-soft"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-bold">{t(d.key)}</span>
                        <span className="block truncate text-[11px] text-muted-foreground">{d.email}</span>
                      </span>
                      <span className="shrink-0 text-[11px] font-bold text-primary">{t('auth.useDemo')}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </PageTransition>
  );
}
