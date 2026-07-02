'use client';

import { useCountUp } from '@/hooks/useCountUp';
import { statistics } from '@/data';
import ScrollReveal from '@/components/ui/ScrollReveal';

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value, 2000);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 tracking-tight">
        {count}
        <span className="text-accent">{suffix}</span>
      </div>
      <p className="text-white/70 text-sm md:text-base font-medium">{label}</p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-secondary" />

      {/* Decorative overlay pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-white/10 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white/10 translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/2 w-48 h-48 rounded-full bg-white/5 -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4
              bg-white/20 text-white tracking-wide">
              Statistik Kami
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight">
              Dipercaya oleh Ratusan Klien
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {statistics.map((stat) => (
            <ScrollReveal key={stat.label} delay={0.1}>
              <StatItem value={stat.value} suffix={stat.suffix} label={stat.label} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
