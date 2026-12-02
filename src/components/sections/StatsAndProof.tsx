import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container } from '../ui/Container';
import { STATS_LIST, StatItem } from '../../data/content';

const StatCounter: React.FC<{ item: StatItem; index: number }> = ({ item, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [currentVal, setCurrentVal] = useState(0);

  useEffect(() => {
    if (!isInView || item.targetNumber === 0) return;

    let startTime: number | null = null;
    const duration = 1600; // ms

    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const val = Math.floor(easeProgress * item.targetNumber);
      setCurrentVal(val);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isInView, item.targetNumber]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, rotateX: 8, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.02 }}
      style={{ transformPerspective: 1000 }}
      className="h-full p-6 sm:p-8 rounded-3xl bg-white dark:bg-surface-darkCard border border-ink-100 dark:border-surface-darkBorder shadow-soft hover:shadow-soft-lg transition-all duration-300 text-center flex flex-col justify-between"
    >
      <div>
        <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-brain-600 via-brain-500 to-electric-600 dark:from-sky-300 dark:via-brain-300 dark:to-cyan-200 bg-clip-text text-transparent mb-2">
          {item.id === 'permissions' ? (
            'Zero-Trust'
          ) : item.id === 'speed' ? (
            `~${currentVal || item.targetNumber}s`
          ) : (
            `${currentVal || item.targetNumber}${item.suffix}`
          )}
        </div>
        <div className="text-sm font-bold text-ink dark:text-white mb-2">
          {item.label}
        </div>
      </div>
      <p className="text-xs text-ink-500 dark:text-ink-400 leading-relaxed font-normal">
        {item.subtext}
      </p>
    </motion.div>
  );
};

export const StatsAndProof: React.FC = () => {
  return (
    <section className="py-20 md:py-28 relative">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-brain-600 dark:text-brain-400 font-semibold mb-2">
            Verifiable Benchmark Standards
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white">
            Engineered for enterprise reliability and speed
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_LIST.map((stat, idx) => (
            <StatCounter key={stat.id} item={stat} index={idx} />
          ))}
        </div>
      </Container>
    </section>
  );
};
