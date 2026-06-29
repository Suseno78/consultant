import { type LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Advantage {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Statistic {
  value: number;
  suffix: string;
  label: string;
}

export interface ProcessStep {
  icon: LucideIcon;
  title: string;
  description: string;
  step: number;
}

export interface Testimonial {
  name: string;
  profession: string;
  rating: number;
  comment: string;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  icon: LucideIcon;
  href: string;
  label: string;
}
