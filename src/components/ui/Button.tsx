import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'white';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  icon,
  iconPosition = 'right',
  className = '',
  ...props
}) => {
  const sizeStyles = {
    sm: 'min-h-[40px] sm:min-h-[36px] px-3.5 py-2 sm:py-1.5 text-xs font-medium rounded-lg gap-1.5',
    md: 'min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-xl gap-2',
    lg: 'min-h-[48px] px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold rounded-2xl gap-2.5',
  };

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-brain-600 via-brain-700 to-electric-600 hover:from-brain-500 hover:via-brain-600 hover:to-electric-500 dark:from-brain-500 dark:via-electric-500 dark:to-brain-600 dark:hover:from-brain-400 dark:hover:to-electric-400 text-white shadow-soft hover:shadow-glow-violet border border-white/15',
    secondary:
      'bg-white/80 dark:bg-surface-darkCard/90 hover:bg-white dark:hover:bg-ink-800 text-ink dark:text-white border border-ink-200/80 dark:border-surface-darkBorder shadow-soft-sm hover:shadow-soft',
    outline:
      'bg-transparent hover:bg-brain-50 dark:hover:bg-brain-950/40 text-brain-600 dark:text-brain-400 border border-brain-300 dark:border-brain-700',
    ghost:
      'bg-transparent hover:bg-ink-100 dark:hover:bg-ink-800/80 text-ink-800 dark:text-ink-100',
    white:
      'bg-white text-ink hover:bg-ink-50 shadow-soft hover:shadow-soft-lg font-semibold',
  };

  const baseStyles =
    'inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brain-500 focus-visible:ring-offset-2 select-none active:scale-[0.98] cursor-pointer';

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="inline-flex shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {content}
    </motion.button>
  );
};
