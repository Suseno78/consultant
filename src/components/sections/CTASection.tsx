'use client';

import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function CTASection() {
  return (
    <section id="kontak" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-secondary" />

      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 text-center">
        <ScrollReveal>
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6
            bg-white/20 text-white tracking-wide">
            Mulai Sekarang
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            Mulailah Perjalanan Menuju{' '}
            <span className="text-accent">Solusi</span>{' '}
            Terbaik Bersama Kami
          </h2>

          <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Jangan ragu untuk memulai perubahan positif dalam hidup Anda. Hubungi kami sekarang
            dan temukan solusi yang tepat melalui konsultasi profesional bersama ahlinya.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              href="https://wa.me/6281234567890"
              className="!bg-white !text-primary hover:!bg-white/90 !shadow-xl !shadow-black/10"
              icon={<ArrowRight size={18} />}
            >
              Hubungi Kami
            </Button>
            <Button
              variant="outline"
              size="lg"
              href="#layanan"
              className="!border-white/40 !text-white hover:!bg-white/10"
            >
              Lihat Layanan
            </Button>
          </div>

          {/* Trust note */}
          <p className="mt-8 text-sm text-white/50">
            🔒 Konsultasi bersifat rahasia dan aman. Respons dalam 24 jam.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
