import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HelpCircle, MessageCircle } from 'lucide-react';
import { useI18n } from '@/i18n';
import { PageTransition, SectionHeading } from '@/components/shared';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/overlays';
import { Button } from '@/components/ui/primitives';

export default function FAQ() {
  const { t } = useI18n();
  const items = Array.from({ length: 10 }, (_, i) => ({
    q: t(`faq.q${i + 1}`),
    a: t(`faq.a${i + 1}`),
  }));

  return (
    <PageTransition>
      <div className="container-page py-12 sm:py-16">
        <SectionHeading
          badge="FAQ"
          title={t('faq.title')}
          subtitle={t('faq.subtitle')}
        />

        <div className="mx-auto max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border bg-card px-5 shadow-soft sm:px-6">
            <Accordion type="single" collapsible defaultValue="q1">
              {items.map((item, i) => (
                <AccordionItem key={i} value={`q${i + 1}`}>
                  <AccordionTrigger>
                    <span className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                        {i + 1}
                      </span>
                      {item.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="ps-9">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-8 flex flex-col items-center gap-4 rounded-2xl border bg-gradient-to-r from-primary/8 to-turquoise-500/8 p-7 text-center"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
              <HelpCircle className="h-6 w-6" />
            </span>
            <h3 className="font-bold">{t('faq.contactCta')}</h3>
            <Link to="/contact">
              <Button>
                <MessageCircle className="h-4 w-4" /> {t('nav.contact')}
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
