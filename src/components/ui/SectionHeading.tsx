'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  center = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={`mb-16 ${center ? 'text-center' : ''}`}
    >
      {label && (
        <span
          className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 tracking-wide
            ${
              light
                ? 'bg-white/20 text-white'
                : 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light'
            }`}
        >
          {label}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-[2.75rem] font-bold leading-tight mb-4
          ${light ? 'text-white' : 'text-text dark:text-white'}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base md:text-lg max-w-2xl leading-relaxed
            ${center ? 'mx-auto' : ''}
            ${light ? 'text-white/80' : 'text-text/60 dark:text-white/60'}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
