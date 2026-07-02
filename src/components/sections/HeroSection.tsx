'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Button from '@/components/ui/Button';
import { fadeInUp, fadeIn, floatAnimation, floatAnimationSlow } from '@/lib/animations';

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5 dark:from-dark-bg dark:via-dark-bg dark:to-primary/10" />

      {/* Decorative elements */}
      <motion.div
        animate={floatAnimation}
        className="absolute top-32 right-[15%] w-72 h-72 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 blur-3xl"
      />
      <motion.div
        animate={floatAnimationSlow}
        className="absolute bottom-32 left-[10%] w-96 h-96 rounded-full bg-gradient-to-br from-secondary/8 to-accent/10 blur-3xl"
      />
      <motion.div
        animate={floatAnimation}
        className="absolute top-1/2 left-[60%] w-48 h-48 rounded-full bg-gradient-to-br from-accent/10 to-primary/5 blur-2xl"
      />

      {/* Decorative geometric shapes */}
      <motion.div
        animate={floatAnimationSlow}
        className="absolute top-40 left-[20%] w-4 h-4 rounded-full bg-primary/30 dark:bg-primary/50"
      />
      <motion.div
        animate={floatAnimation}
        className="absolute top-60 right-[25%] w-3 h-3 rounded-full bg-secondary/40 dark:bg-secondary/60"
      />
      <motion.div
        animate={floatAnimationSlow}
        className="absolute bottom-40 right-[15%] w-5 h-5 rounded-full bg-accent/40"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left">
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-light
                text-sm font-semibold mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Konsultasi Profesional Modern
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-text dark:text-white
                leading-[1.15] mb-6 tracking-tight"
            >
              Temukan{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Solusi
              </span>{' '}
              dan Kembangkan Potensi Bersama VKonsultan
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.15 }}
              className="text-base md:text-lg text-text/60 dark:text-white/60 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Platform konsultasi profesional modern untuk mendukung pengembangan diri, karier, bisnis, keluarga, dan hubungan Anda dengan solusi yang tepat dan terpercaya.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <Button
                variant="primary"
                size="lg"
                href="#kontak"
                onClick={() => handleScroll('#kontak')}
                icon={<ArrowRight size={18} />}
              >
                Konsultasi Sekarang
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="#layanan"
                onClick={() => handleScroll('#layanan')}
              >
                Pelajari Layanan
              </Button>
            </motion.div>

          </div>

          {/* Right: Illustration */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-lg mx-auto">
              {/* Main illustration card */}
              <motion.div
                animate={floatAnimationSlow}
                className="relative z-10 rounded-[24px] p-8
                  bg-card dark:bg-dark-card
                  shadow-neu-raised dark:shadow-neu-raised-dark"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 dark:from-primary/30 dark:to-secondary/30 flex items-center justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                        <path d="M12 6v6l4 2" />
                        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-text dark:text-white mb-2">
                    Sesi Konsultasi
                  </h3>
                  <p className="text-text/60 dark:text-white/60 text-sm mb-4">
                    Solusi tepat untuk setiap kebutuhan Anda
                  </p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className="text-accent text-lg">★</span>
                    ))}
                  </div>
                  <span className="text-text/50 dark:text-white/50 text-xs mt-1">
                    4.9/5.0 Rating
                  </span>
                </div>
              </motion.div>

              {/* Floating mini cards */}
              <motion.div
                animate={floatAnimation}
                className="absolute -top-4 -right-4 z-20 px-4 py-3 rounded-2xl
                  bg-card dark:bg-dark-card shadow-neu-flat dark:shadow-neu-flat-dark"
              >
                <div className="flex items-center gap-2">
                  <span className="text-green-500 text-lg">✓</span>
                  <span className="text-sm font-medium text-text dark:text-white">Terjamin</span>
                </div>
              </motion.div>

              <motion.div
                animate={floatAnimationSlow}
                className="absolute -bottom-4 -left-4 z-20 px-4 py-3 rounded-2xl
                  bg-card dark:bg-dark-card shadow-neu-flat dark:shadow-neu-flat-dark"
              >
                <div className="flex items-center gap-2">
                  <span className="text-primary text-lg">🕐</span>
                  <span className="text-sm font-medium text-text dark:text-white">Fleksibel</span>
                </div>
              </motion.div>

              {/* Background decoration */}
              <div className="absolute -inset-8 rounded-[32px] bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 -z-10" />
            </div>
          </motion.div>
        </div>

        {/* Scroll down indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.button
            onClick={() => handleScroll('#tentang')}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-1 text-text/40 dark:text-white/40
              hover:text-text/60 dark:hover:text-white/60 transition-colors"
            aria-label="Scroll down"
          >
            <span className="text-xs font-medium">Scroll</span>
            <ChevronDown size={16} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
