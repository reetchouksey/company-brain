import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

interface Scroll3DWrapProps {
  children: React.ReactNode;
  className?: string;
  intensity?: 'subtle' | 'medium';
}

export const Scroll3DWrap: React.FC<Scroll3DWrapProps> = ({
  children,
  className = '',
  intensity = 'medium',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.42'],
  });

  const startRotate = intensity === 'medium' ? 10 : 6;
  const startY = intensity === 'medium' ? 44 : 24;
  const startScale = intensity === 'medium' ? 0.94 : 0.97;

  const rotateX = useTransform(scrollYProgress, [0, 1], [startRotate, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [startY, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [startScale, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.45, 0.85, 1]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className} style={{ perspective: '1200px' }}>
      <motion.div
        style={{
          rotateX,
          y,
          scale,
          opacity,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
