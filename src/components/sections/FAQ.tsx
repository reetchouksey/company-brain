import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { FAQ_LIST, FAQItem } from '../../data/content';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_LIST[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 md:py-32 bg-ink-50/40 dark:bg-ink-950/30 border-y border-ink-100 dark:border-surface-darkBorder/60">
      <Container size="narrow">
        <SectionHeading
          badge="Common Questions"
          title="Frequently asked questions"
          highlightWord="questions"
          subtitle="Everything you need to know about security, connectors, citations, and team onboarding."
        />

        <div className="space-y-4">
          {FAQ_LIST.map((item: FAQItem) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white dark:bg-surface-darkCard border border-ink-200/80 dark:border-surface-darkBorder shadow-soft-sm overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  id={`faq-btn-${item.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between p-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brain-500"
                >
                  <span className="text-base sm:text-lg font-bold text-ink dark:text-white pr-4">
                    {item.question}
                  </span>
                  <div className={`p-2 rounded-xl transition-all duration-200 shrink-0 ${
                    isOpen ? 'bg-brain-50 dark:bg-brain-950/60 text-brain-600 dark:text-brain-400 rotate-180' : 'text-ink-400 hover:text-ink-600'
                  }`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-ink-800/80 dark:text-ink-200/80 leading-relaxed border-t border-ink-100/60 dark:border-surface-darkBorder/40">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
