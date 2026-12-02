import React from 'react';

interface BrainLogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const BrainLogo: React.FC<BrainLogoProps> = ({
  className = '',
  iconOnly = false,
  size = 'md',
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Sleek SVG Brain Icon */}
      <div className={`relative flex items-center justify-center ${iconSizes[size]} rounded-xl bg-gradient-to-tr from-brain-600 via-brain-500 to-electric-500 p-1.5 shadow-soft text-white`}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-full h-full"
        >
          {/* Left Hemisphere */}
          <path d="M9.5 3a3.5 3.5 0 0 0-3.5 3.5c0 .3.05.6.14.88A3 3 0 0 0 4 10.2a3 3 0 0 0 .5 5.92A3 3 0 0 0 7.5 20c.5 0 .97-.1 1.4-.3" />
          {/* Right Hemisphere */}
          <path d="M14.5 3a3.5 3.5 0 0 1 3.5 3.5c0 .3-.05.6-.14.88A3 3 0 0 1 20 10.2a3 3 0 0 1-.5 5.92A3 3 0 0 1 16.5 20c-.5 0-.97-.1-1.4-.3" />
          {/* Center Bridge & Neural Nodes */}
          <path d="M12 4v16" strokeDasharray="2 2" strokeOpacity="0.8" />
          <path d="M8 8.5h8" strokeOpacity="0.8" />
          <path d="M7 13.5h10" strokeOpacity="0.8" />
          <circle cx="9.5" cy="8.5" r="1" fill="currentColor" />
          <circle cx="14.5" cy="8.5" r="1" fill="currentColor" />
          <circle cx="9.5" cy="13.5" r="1" fill="currentColor" />
          <circle cx="14.5" cy="13.5" r="1" fill="currentColor" />
        </svg>
      </div>

      {!iconOnly && (
        <span className={`font-heading font-extrabold tracking-tight text-ink dark:text-white ${textSizes[size]}`}>
          Company<span className="bg-gradient-to-r from-brain-600 to-electric-600 dark:from-sky-300 dark:via-brain-300 dark:to-cyan-200 bg-clip-text text-transparent ml-1">Brain</span>
        </span>
      )}
    </div>
  );
};
