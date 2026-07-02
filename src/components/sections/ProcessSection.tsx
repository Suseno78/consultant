'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { processSteps } from '@/data';
import { staggerContainer, staggerItem } from '@/lib/animations';

export default function ProcessSection() {
  return (
    <section className="py-20 md:py-28 bg-card/50 dark:bg-dark-card/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          label="Alur Konsultasi"
          title="Langkah Mudah Memulai Konsultasi"
          subtitle="Proses konsultasi kami dirancang sederhana agar Anda merasa nyaman dari awal hingga akhir."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="relative"
        >
          {/* Desktop timeline line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[2px]
            bg-gradient-to-r from-transparent via-primary/20 to-transparent
            dark:via-primary/30 -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                variants={staggerItem}
                className="relative"
              >
                <div className="flex flex-col items-center text-center p-6 md:p-8 rounded-[20px]
                  bg-card dark:bg-dark-card
                  shadow-neu-flat dark:shadow-neu-flat-dark
                  hover:shadow-neu-hover dark:hover:shadow-neu-hover-dark
                  transition-all duration-300 group relative">

                  {/* Step number */}
                  <div className="absolute -top-3 right-4 w-7 h-7 rounded-lg
                    bg-accent text-text text-xs font-bold
                    flex items-center justify-center shadow-md">
                    {step.step}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl mb-5
                    bg-gradient-to-br from-primary/10 to-secondary/10
                    dark:from-primary/20 dark:to-secondary/20
                    flex items-center justify-center
                    group-hover:from-primary group-hover:to-secondary
                    transition-all duration-500">
                    <step.icon
                      size={28}
                      className="text-primary dark:text-primary-light
                        group-hover:text-white transition-colors duration-500"
                    />
                  </div>

                  <h3 className="text-base font-bold text-text dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text/60 dark:text-white/60 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow connector (hidden on last item and mobile) */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 z-10 -translate-y-1/2
                    text-primary/30 dark:text-primary/50">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M6 3l5 5-5 5V3z" />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
