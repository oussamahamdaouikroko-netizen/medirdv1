import { Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/lib/auth';
import { LogoMark } from './Logo';

export function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }}
      >
        <LogoMark size={44} />
      </motion.div>
      <p className="text-sm font-medium text-muted-foreground">…</p>
    </div>
  );
}

export function RequireRole({
  role,
  children,
}: {
  role: 'patient' | 'doctor' | 'admin';
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <RouteFallback />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (user.role !== role) {
    const home = user.role === 'admin' ? '/admin' : user.role === 'doctor' ? '/doctor' : '/patient';
    return <Navigate to={home} replace />;
  }
  return <>{children}</>;
}
