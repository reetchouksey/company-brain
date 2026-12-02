import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { TESTIMONIALS_LIST } from '../../data/content';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_LIST.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_LIST.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS_LIST[currentIndex];

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-ink-50/40 dark:bg-ink-950/30 border-y border-ink-100 dark:border-surface-darkBorder/60 relative overflow-hidden">
      <Container>
        <SectionHeading
          badge="Customer Stories"
          title="Loved by teams that value their focus"
          highlightWord="value their focus"
          subtitle="See how knowledge-driven organizations eliminate repetitive questions and preserve engineering velocity."
        />

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main Card with AnimatePresence */}
          <div className="relative min-h-[300px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="w-full rounded-3xl bg-white dark:bg-surface-darkCard border border-ink-100 dark:border-surface-darkBorder p-8 sm:p-12 shadow-soft-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <Quote className="w-9 h-9 sm:w-10 sm:h-10 text-brain-500/30 rotate-180 shrink-0" />
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-200/60">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      {current.verifiedMetric}
                    </span>
                  </div>

                  <blockquote className="text-[clamp(1.0625rem,2vw,1.5rem)] font-medium text-ink dark:text-white leading-relaxed mb-8">
                    "{current.quote}"
                  </blockquote>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-ink-100 dark:border-surface-darkBorder/80">
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-brain-600 to-electric-600 text-white font-bold text-sm flex items-center justify-center shadow-soft shrink-0">
                      {current.avatarSeed}
                    </div>
                    <div className="min-w-0">
                      <div className="text-base font-bold text-ink dark:text-white truncate">
                        {current.authorTitle}
                      </div>
                      <div className="text-xs sm:text-sm text-ink-500 dark:text-ink-400 truncate">
                        {current.companyPlaceholder}
                      </div>
                    </div>
                  </div>

                  {/* Navigation controls */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={prevSlide}
                      aria-label="Previous testimonial"
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-ink-200 dark:border-surface-darkBorder hover:bg-ink-100 dark:hover:bg-ink-800 text-ink dark:text-white transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextSlide}
                      aria-label="Next testimonial"
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-ink-200 dark:border-surface-darkBorder hover:bg-ink-100 dark:hover:bg-ink-800 text-ink dark:text-white transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center items-center gap-1 mt-8">
            {TESTIMONIALS_LIST.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className="min-h-[44px] min-w-[32px] flex items-center justify-center px-1"
              >
                <span
                  className={`transition-all duration-300 rounded-full h-2 block ${currentIndex === idx
                      ? 'w-8 bg-brain-600'
                      : 'w-2 bg-ink-200 dark:bg-ink-700 hover:bg-brain-400'
                    }`}
                />
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
