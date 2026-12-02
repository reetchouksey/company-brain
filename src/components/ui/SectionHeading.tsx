import React from 'react';
import { motion } from 'framer-motion';
import { Badge, BadgeProps } from './Badge';

interface SectionHeadingProps {
  badge?: string;
  badgeVariant?: BadgeProps['variant'];
  title: string;
  highlightWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  badgeVariant = 'violet',
  title,
  highlightWord,
  subtitle,
  align = 'center',
  className = '',
}) => {
  const isCentered = align === 'center';

  const renderTitle = () => {
    if (!highlightWord || !title.includes(highlightWord)) {
      return title;
    }
    const parts = title.split(highlightWord);
    return (
      <>
        {parts[0]}
        <span className="bg-gradient-to-r from-brain-600 via-brain-500 to-electric-600 dark:from-sky-300 dark:via-brain-300 dark:to-cyan-200 bg-clip-text text-transparent">
          {highlightWord}
        </span>
        {parts[1]}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`mb-12 md:mb-16 ${isCentered ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'} ${className}`}
    >
      {badge && (
        <div className={`mb-4 flex ${isCentered ? 'justify-center' : 'justify-start'}`}>
          <Badge variant={badgeVariant}>{badge}</Badge>
        </div>
      )}
      <h2 className="text-[clamp(1.75rem,3.2vw,2.85rem)] font-extrabold tracking-tight text-ink dark:text-white leading-[1.14]">
        {renderTitle()}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[clamp(0.95rem,1.2vw,1.125rem)] text-ink-800/80 dark:text-ink-200/80 leading-relaxed font-normal">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
