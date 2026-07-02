'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { hoverLift } from '@/lib/animations';

interface NeuCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: string;
}

export default function NeuCard({
  children,
  className = '',
  hover = true,
  padding = 'p-6 md:p-8',
}: NeuCardProps) {
  return (
    <motion.div
      whileHover={hover ? hoverLift : undefined}
      className={`
        rounded-[20px] ${padding}
        bg-card dark:bg-dark-card
        shadow-neu-flat dark:shadow-neu-flat-dark
        transition-shadow duration-300
        ${hover ? 'hover:shadow-neu-hover dark:hover:shadow-neu-hover-dark cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
