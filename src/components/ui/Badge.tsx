import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'violet' | 'blue' | 'pink' | 'neutral' | 'success';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'violet',
  className = '',
  icon,
}) => {
  const variantStyles = {
    violet:
      'bg-brain-50 text-brain-700 border-brain-200/80 dark:bg-brain-900/70 dark:text-sky-300 dark:border-brain-700/80',
    blue:
      'bg-electric-50 text-electric-700 border-electric-200/80 dark:bg-ink-900/80 dark:text-sky-300 dark:border-brain-700/80',
    pink:
      'bg-accentPink-50 text-accentPink-600 border-ink-200/80 dark:bg-ink-900/80 dark:text-sky-300 dark:border-brain-700/80',
    neutral:
      'bg-ink-100 text-ink-800 border-ink-200 dark:bg-surface-darkBorder/50 dark:text-ink-200 dark:border-surface-darkBorder',
    success:
      'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/80',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide border shadow-soft-sm uppercase ${variantStyles[variant]} ${className}`}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      {children}
    </span>
  );
};
