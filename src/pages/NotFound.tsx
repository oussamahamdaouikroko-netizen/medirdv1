import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useI18n } from '@/i18n';
import { Button } from '@/components/ui/primitives';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="auth-backdrop flex min-h-[70vh] items-center justify-center px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <motion.p
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="text-[6rem] font-extrabold leading-none text-gradient sm:text-[8rem]"
        >
          404
        </motion.p>
        <h1 className="mt-3 text-xl font-bold sm:text-2xl">{t('common.notFoundPage')}</h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">{t('common.notFoundDesc')}</p>
        <Link to="/" className="mt-6 inline-block">
          <Button size="lg">{t('common.goHome')}</Button>
        </Link>
      </motion.div>
    </div>
  );
}
