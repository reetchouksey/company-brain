import React, { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide' | 'full';
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  size = 'default',
}) => {
  const sizeClasses = {
    narrow: 'max-w-5xl',
    default: 'max-w-[1720px]',
    wide: 'max-w-[1880px]',
    full: 'max-w-full',
  };

  return (
    <div className={`mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 w-full ${sizeClasses[size]} ${className}`}>
      {children}
    </div>
  );
};
