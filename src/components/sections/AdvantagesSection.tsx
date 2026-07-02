'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { advantages } from '@/data';
import { staggerContainer, staggerItem } from '@/lib/animations';

export default function AdvantagesSection() {
  return (
    <section id="keunggulan" className="py-20 md:py-28 bg-background dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          label="Keunggulan"
          title="Mengapa Memilih Kami?"
          subtitle="Kami berkomitmen memberikan pengalaman konsultasi terbaik dengan standar profesionalisme tertinggi."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {advantages.map((advantage, index) => (
            <motion.div
              key={advantage.title}
              variants={staggerItem}
              whileHover={{ y: -4 }}
              className="relative p-6 md:p-8 rounded-[20px]
                bg-card dark:bg-dark-card
                shadow-neu-flat dark:shadow-neu-flat-dark
                hover:shadow-neu-hover dark:hover:shadow-neu-hover-dark
                transition-shadow duration-300 group overflow-hidden"
            >
              {/* Decorative gradient on hover */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full
                bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10
                -translate-y-1/2 translate-x-1/2 transition-transform duration-500
                group-hover:scale-150" />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl
                    bg-primary/10 dark:bg-primary/20
                    flex items-center justify-center
                    group-hover:bg-primary transition-colors duration-300">
                    <advantage.icon
                      size={22}
                      className="text-primary dark:text-primary-light
                        group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <span className="text-xs font-bold text-primary/30 dark:text-primary-light/30">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-text dark:text-white mb-2">
                  {advantage.title}
                </h3>
                <p className="text-sm text-text/60 dark:text-white/60 leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
