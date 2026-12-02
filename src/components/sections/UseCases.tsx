import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Headphones,
  Cog,
  Briefcase,
  CheckCircle2,
  HeartHandshake,
  Compass,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { USE_CASES_LIST, PersonaItem } from '../../data/content';

export const UseCases: React.FC = () => {
  const getPersonaIcon = (id: string) => {
    switch (id) {
      case 'hr':
        return <HeartHandshake className="w-6 h-6 text-accentPink-500" />;
      case 'support':
        return <Headphones className="w-6 h-6 text-electric-500" />;
      case 'operations':
        return <Cog className="w-6 h-6 text-brain-500" />;
      case 'leadership':
        return <Compass className="w-6 h-6 text-emerald-500" />;
      default:
        return <Users className="w-6 h-6 text-brain-500" />;
    }
  };

  return (
    <section id="use-cases" className="py-20 md:py-32 relative">
      <Container>
        <SectionHeading
          badge="Who It's For"
          title="Empower every department with instant context"
          highlightWord="instant context"
          subtitle="From new hire questions to executive board decks, Company Brain serves the exact answers your team needs to move fast."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {USE_CASES_LIST.map((item: PersonaItem, idx: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24, rotateX: 8, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
              whileHover={{ y: -8, scale: 1.01 }}
              style={{ transformPerspective: 1000 }}
              className="h-full rounded-3xl bg-white dark:bg-surface-darkCard border border-ink-100 dark:border-surface-darkBorder p-7 shadow-soft hover:shadow-soft-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-surface-light dark:bg-ink-900 border border-ink-100 dark:border-surface-darkBorder flex items-center justify-center mb-6 shadow-soft-sm">
                  {getPersonaIcon(item.id)}
                </div>

                <div className="text-xs font-semibold uppercase tracking-wider text-brain-600 dark:text-brain-400 mb-1">
                  {item.tagline}
                </div>
                <h3 className="text-xl font-bold text-ink dark:text-white mb-3">
                  {item.role}
                </h3>
                <p className="text-xs sm:text-sm text-ink-800/75 dark:text-ink-300/75 leading-relaxed mb-6">
                  {item.benefit}
                </p>
              </div>

              <div className="pt-4 border-t border-ink-100 dark:border-surface-darkBorder/80 space-y-2">
                {item.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-2 text-xs text-ink-700 dark:text-ink-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
