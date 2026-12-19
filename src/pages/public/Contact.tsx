import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { useI18n } from '@/i18n';
import { api, ApiError } from '@/lib/api';
import { PageTransition } from '@/components/shared';
import { Button, Card, Input, Label, Textarea, Badge } from '@/components/ui/primitives';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/overlays';
import { isPhoneDZ } from '@/lib/utils';

export default function Contact() {
  const { t } = useI18n();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [supportEmail, setSupportEmail] = useState('support@medirdv.dz');

  useEffect(() => {
    api.get<{ supportEmail: string }>('/platform').then((r) => setSupportEmail(r.supportEmail)).catch(() => {});
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = t('err.required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errs.email = t('err.email');
    if (phone && !isPhoneDZ(phone)) errs.phone = t('err.phone');
    if (subject.trim().length < 3) errs.subject = t('err.required');
    if (body.trim().length < 10) errs.body = t('err.required');
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    setError(null);
    try {
      await api.post('/contact', { name: name.trim(), email: email.trim(), phone: phone.trim() || undefined, subject: subject.trim(), body: body.trim() }, { auth: false });
      setSent(true);
    } catch (e2) {
      setError(e2 instanceof ApiError ? e2.message : t('err.INTERNAL'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <PageTransition>
      <div className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t('contact.title')}</h1>
          <p className="mt-3 text-muted-foreground">{t('contact.subtitle')}</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-[1.5fr_1fr]">
          {/* Form */}
          <Card className="p-6 sm:p-7">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 15 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-success/12 text-success"
                  >
                    <CheckCircle2 className="h-8 w-8" />
                  </motion.span>
                  <h2 className="mt-5 text-lg font-bold">{t('contact.sentTitle')}</h2>
                  <p className="mt-2 max-w-sm text-sm text-muted-foreground">{t('contact.sentDesc')}</p>
                  <Button
                    variant="outline"
                    className="mt-6"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setSubject('');
                      setBody('');
                    }}
                  >
                    {t('contact.sendAnother')}
                  </Button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} className="space-y-4" noValidate initial={{ opacity: 1 }}>
                  <h2 className="text-base font-bold">{t('contact.formTitle')}</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label>{t('common.name')}</Label>
                      <Input value={name} onChange={(e) => setName(e.target.value)} error={!!errors.name} placeholder="Amine Larbi" />
                      {errors.name && <p className="pt-1 text-xs font-medium text-destructive">{errors.name}</p>}
                    </div>
                    <div>
                      <Label>{t('common.email')}</Label>
                      <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={!!errors.email} placeholder="you@example.dz" />
                      {errors.email && <p className="pt-1 text-xs font-medium text-destructive">{errors.email}</p>}
                    </div>
                    <div>
                      <Label>
                        {t('common.phone')} <span className="text-[11px] text-muted-foreground">({t('common.optional')})</span>
                      </Label>
                      <Input value={phone} onChange={(e) => setPhone(e.target.value)} error={!!errors.phone} placeholder="0550 12 34 56" />
                      {errors.phone && <p className="pt-1 text-xs font-medium text-destructive">{errors.phone}</p>}
                    </div>
                    <div>
                      <Label>{t('common.subject')}</Label>
                      <Input value={subject} onChange={(e) => setSubject(e.target.value)} error={!!errors.subject} placeholder="Question" />
                      {errors.subject && <p className="pt-1 text-xs font-medium text-destructive">{errors.subject}</p>}
                    </div>
                  </div>
                  <div>
                    <Label>{t('common.message')}</Label>
                    <Textarea value={body} onChange={(e) => setBody(e.target.value)} error={!!errors.body} placeholder="…" rows={5} />
                    {errors.body && <p className="pt-1 text-xs font-medium text-destructive">{errors.body}</p>}
                  </div>
                  {error && <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">{error}</p>}
                  <Button type="submit" size="lg" loading={busy} className="w-full sm:w-auto">
                    {!busy && <Send className="h-4 w-4 rtl:-scale-x-100" />} {t('common.submit')}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </Card>

          {/* Info */}
          <div className="space-y-4">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
              <Card className="p-6">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-muted-foreground">{t('contact.infoTitle')}</h3>
                <ul className="space-y-4 text-sm">
                  <InfoRow icon={Mail} label={t('common.email')} value={supportEmail} href={`mailto:${supportEmail}`} />
                  <InfoRow icon={Phone} label={t('common.phone')} value={t('contact.phoneValue')} />
                  <InfoRow icon={MapPin} label={t('common.address')} value={t('contact.addressValue')} />
                  <InfoRow icon={Clock} label={t('common.time')} value={t('contact.hours')} />
                </ul>
              </Card>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
              <Card className="bg-gradient-to-br from-brand-600 to-turquoise-600 p-6 text-white">
                <MessageSquare className="h-6 w-6" />
                <h3 className="mt-3 font-bold">{t('nav.faq')}</h3>
                <p className="mt-1.5 text-sm text-white/85">{t('faq.subtitle')}</p>
                <a href="/faq" className="mt-4 inline-flex items-center gap-1 text-sm font-bold hover:underline">
                  {t('faq.title')} →
                </a>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

function InfoRow({ icon: Icon, label, value, href }: { icon: any; label: string; value: string; href?: string }) {
  const content = (
    <span className="flex items-start gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
        <span className="block break-words text-[13px] font-medium">{value}</span>
      </span>
    </span>
  );
  return <li>{href ? <a href={href} className="hover:text-primary">{content}</a> : content}</li>;
}
