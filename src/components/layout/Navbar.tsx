'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useActiveSection } from '@/hooks/useActiveSection';
import { navItems } from '@/data';
import { navbarVariants, navbarVariantsDark } from '@/lib/animations';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggle } = useTheme();
  const activeSection = useActiveSection(
    navItems.map((item) => item.href.replace('#', ''))
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        variants={isDark ? navbarVariantsDark : navbarVariants}
        animate={scrolled ? 'scrolled' : 'top'}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 right-0 z-[90] px-4 md:px-8"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="VKonsultan"
                width={36}
                height={36}
                className="object-contain"
              />
            </div>
            <span className="text-lg font-bold text-text dark:text-white tracking-tight hidden sm:block">
              V<span className="text-primary">Konsultan</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                className={`relative px-3 py-2 text-sm font-medium rounded-xl transition-colors duration-200
                  ${
                    activeSection === item.href
                      ? 'text-primary dark:text-primary-light'
                      : 'text-text/70 hover:text-text dark:text-white/70 dark:hover:text-white'
                  }`}
              >
                {item.label}
                {activeSection === item.href && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute inset-0 bg-primary/10 dark:bg-primary/20 rounded-xl -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Dark mode toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggle}
              aria-label="Toggle dark mode"
              className="w-10 h-10 rounded-xl flex items-center justify-center
                bg-white/50 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/20
                text-text dark:text-white transition-colors"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </motion.button>

            {/* CTA Button */}
            <a
              href="#kontak"
              onClick={(e) => { e.preventDefault(); handleNavClick('#kontak'); }}
              className="hidden md:inline-flex px-5 py-2.5 text-sm font-semibold rounded-2xl
                bg-primary text-white shadow-lg shadow-primary/25
                hover:shadow-xl hover:shadow-primary/30 hover:bg-primary-dark
                transition-all duration-300"
            >
              Konsultasi
            </a>

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center
                bg-white/50 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/20
                text-text dark:text-white transition-colors"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[85] bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed top-0 right-0 bottom-0 w-72 z-[95]
              bg-background dark:bg-dark-bg shadow-2xl
              flex flex-col p-6 pt-20 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                  className={`px-4 py-3 text-base font-medium rounded-xl transition-colors
                    ${
                      activeSection === item.href
                        ? 'text-primary bg-primary/10 dark:text-primary-light dark:bg-primary/20'
                        : 'text-text/70 hover:text-text hover:bg-white/50 dark:text-white/70 dark:hover:text-white dark:hover:bg-white/10'
                    }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            <motion.a
              href="#kontak"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              onClick={(e) => { e.preventDefault(); handleNavClick('#kontak'); }}
              className="mt-6 px-6 py-3 text-center text-base font-semibold rounded-2xl
                bg-primary text-white shadow-lg shadow-primary/25"
            >
              Konsultasi Sekarang
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
