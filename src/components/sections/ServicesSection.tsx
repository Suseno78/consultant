'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import NeuCard from '@/components/ui/NeuCard';
import { services } from '@/data';
import { staggerContainer, staggerItem } from '@/lib/animations';

export default function ServicesSection() {
  return (
    <section id="layanan" className="py-20 md:py-28 bg-card/50 dark:bg-dark-card/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          label="Layanan Kami"
          title="Solusi Konsultasi untuk Setiap Kebutuhan"
          subtitle="Kami menyediakan berbagai layanan konsultasi profesional yang dirancang untuk membantu Anda mencapai tujuan dan mengatasi tantangan."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={staggerItem}>
              <NeuCard className="h-full group">
                <div className="flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl
                    bg-gradient-to-br from-primary/10 to-secondary/10
                    dark:from-primary/20 dark:to-secondary/20
                    flex items-center justify-center mb-5
                    group-hover:from-primary group-hover:to-secondary
                    transition-all duration-500">
                    <service.icon
                      size={24}
                      className="text-primary dark:text-primary-light
                        group-hover:text-white transition-colors duration-500"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-text dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-text/60 dark:text-white/60 leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-text/5 dark:border-white/5">
                    <span className="text-sm font-semibold text-primary dark:text-primary-light
                      group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform duration-300">
                      Selengkapnya →
                    </span>
                  </div>
                </div>
              </NeuCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
