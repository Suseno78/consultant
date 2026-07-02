'use client';

import { motion } from 'framer-motion';
import { Eye, Target, Compass, Heart } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { staggerContainer, staggerItem } from '@/lib/animations';

const values = [
  {
    icon: Eye,
    title: 'Visi',
    description: 'Menjadi platform konsultasi terdepan yang memberdayakan individu dan organisasi untuk mencapai potensi terbaik mereka.',
  },
  {
    icon: Target,
    title: 'Misi',
    description: 'Menyediakan layanan konsultasi profesional, personal, dan berbasis solusi untuk memenuhi berbagai kebutuhan klien.',
  },
  {
    icon: Compass,
    title: 'Pendekatan',
    description: 'Menggabungkan wawasan profesional, praktik terbaik, dan pemahaman mendalam akan kebutuhan unik setiap klien.',
  },
  {
    icon: Heart,
    title: 'Nilai',
    description: 'Profesionalisme, empati, integritas, dan inovasi menjadi fondasi dalam setiap layanan yang kami berikan.',
  },
];

export default function AboutSection() {
  return (
    <section id="tentang" className="py-20 md:py-28 bg-background dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          label="Tentang Kami"
          title="Platform Konsultasi Modern untuk Setiap Kebutuhan"
          subtitle="Kami hadir sebagai mitra tepercaya dalam perjalanan pengembangan diri dan solusi atas berbagai tantangan hidup Anda."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Decorative card */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="rounded-[24px] p-8 md:p-10
                bg-card dark:bg-dark-card
                shadow-neu-raised dark:shadow-neu-raised-dark">
                <div className="space-y-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary
                    flex items-center justify-center shadow-lg shadow-primary/20">
                    <Compass size={28} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-text dark:text-white">
                    Siapa Kami?
                  </h3>
                  <p className="text-text/60 dark:text-white/60 leading-relaxed">
                    VKonsultan adalah platform konsultasi profesional modern yang menyediakan
                    berbagai layanan konsultasi untuk membantu Anda menghadapi berbagai aspek
                    kehidupan. Dengan pendekatan personal dan berbasis praktik terbaik, kami
                    hadir untuk mendukung setiap langkah Anda menuju pertumbuhan dan solusi.
                  </p>
                  <p className="text-text/60 dark:text-white/60 leading-relaxed">
                    Kami percaya setiap individu dan bisnis memiliki potensi unik untuk
                    berkembang. Tim konsultan berpengalaman kami siap membantu — baik dalam
                    pengembangan pribadi, perencanaan karier, strategi bisnis, hingga
                    kesejahteraan keluarga dan hubungan.
                  </p>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 -z-10" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-gradient-to-br from-accent/10 to-primary/5 dark:from-accent/20 dark:to-primary/10 -z-10" />
            </div>
          </ScrollReveal>

          {/* Right - Values grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {values.map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                className="p-5 rounded-[20px]
                  bg-card dark:bg-dark-card
                  shadow-neu-flat dark:shadow-neu-flat-dark
                  hover:shadow-neu-hover dark:hover:shadow-neu-hover-dark
                  transition-shadow duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 dark:bg-primary/20
                  flex items-center justify-center mb-3
                  group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <item.icon size={20} className="text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <h4 className="text-base font-bold text-text dark:text-white mb-1.5">
                  {item.title}
                </h4>
                <p className="text-sm text-text/60 dark:text-white/60 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
