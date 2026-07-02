'use client';

import Image from 'next/image';
import { navItems, socialLinks } from '@/data';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-text dark:bg-dark-card pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 flex items-center justify-center">
                  <Image
                    src="/logo.png"
                    alt="VKonsultan"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <span className="text-lg font-bold text-white tracking-tight">
                  V<span className="text-primary-light">Konsultan</span>
                </span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Platform konsultasi profesional modern yang siap mendukung perjalanan
                pengembangan diri dan kesuksesan Anda.
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-label={link.label}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-primary
                      flex items-center justify-center text-white/70 hover:text-white
                      transition-all duration-300"
                  >
                    <link.icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                Navigasi
              </h3>
              <ul className="space-y-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                      className="text-white/60 hover:text-white text-sm transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                Layanan
              </h3>
              <ul className="space-y-2.5">
                <li><span className="text-white/60 text-sm">Konsultasi Pribadi</span></li>
                <li><span className="text-white/60 text-sm">Konsultasi Hubungan</span></li>
                <li><span className="text-white/60 text-sm">Konsultasi Karier</span></li>
                <li><span className="text-white/60 text-sm">Konsultasi Keluarga</span></li>
                <li><span className="text-white/60 text-sm">Konsultasi Bisnis</span></li>
                <li><span className="text-white/60 text-sm">Pengembangan Diri</span></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                Kontak
              </h3>
              <ul className="space-y-2.5">
                <li className="text-white/60 text-sm">
                  📧 info@konsultanspiritual.com
                </li>
                <li className="text-white/60 text-sm">
                  📱 +62 812 3456 7890
                </li>
                <li className="text-white/60 text-sm">
                  📍 Jakarta, Indonesia
                </li>
                <li className="text-white/60 text-sm">
                  🕐 Senin - Sabtu, 09:00 - 18:00
                </li>
              </ul>
            </div>
          </div>
        </ScrollReveal>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} VKonsultan. Hak cipta dilindungi.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">
                Kebijakan Privasi
              </a>
              <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">
                Syarat & Ketentuan
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
