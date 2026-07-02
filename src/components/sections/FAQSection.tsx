'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { faqItems } from '@/data';

function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div className="rounded-[20px] overflow-hidden
      bg-card dark:bg-dark-card
      shadow-neu-flat dark:shadow-neu-flat-dark
      transition-shadow duration-300
      hover:shadow-neu-hover dark:hover:shadow-neu-hover-dark">
      <button
        onClick={onClick}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between px-6 py-5 text-left
          group transition-colors duration-200"
      >
        <span className="text-base font-semibold text-text dark:text-white pr-4">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 w-8 h-8 rounded-xl
            bg-primary/10 dark:bg-primary/20
            flex items-center justify-center
            group-hover:bg-primary group-hover:text-white
            text-primary dark:text-primary-light transition-colors duration-300"
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 pt-0">
              <div className="w-full h-px bg-text/5 dark:bg-white/5 mb-4" />
              <p className="text-sm text-text/60 dark:text-white/60 leading-relaxed">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-card/50 dark:bg-dark-card/50">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <SectionHeading
          label="FAQ"
          title="Pertanyaan yang Sering Diajukan"
          subtitle="Temukan jawaban atas pertanyaan umum tentang layanan konsultasi kami."
        />

        <ScrollReveal>
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onClick={() => toggleItem(index)}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
