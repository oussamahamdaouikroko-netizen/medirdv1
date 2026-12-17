import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn('relative inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 via-brand-500 to-turquoise-500 shadow-soft', className)}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h4l2.5-6 4 12L16 12h5" />
      </svg>
    </span>
  );
}

export function Logo({
  size = 36,
  className,
  wordmarkClass,
  to = '/',
  onClick,
}: {
  size?: number;
  className?: string;
  wordmarkClass?: string;
  to?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn('focus-ring flex items-center gap-2.5 rounded-lg', className)}
      aria-label="Medirdv home"
    >
      <LogoMark size={size} />
      <span className={cn('text-[1.35rem] font-extrabold leading-none tracking-tight', wordmarkClass)}>
        Med<span className="text-gradient">irdv</span>
      </span>
    </Link>
  );
}
