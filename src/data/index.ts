import {
  Heart,
  Users,
  Briefcase,
  Home,
  ShieldCheck,
  Award,
  UserCheck,
  CalendarClock,
  Sofa,
  Zap,
  MessageCircle,
  CalendarDays,
  Video,
  HeartHandshake,
  Globe,
  MessageSquare,
  AtSign,
  Mail,
  Building2,
  TrendingUp,
} from 'lucide-react';
import type {
  NavItem,
  Service,
  Advantage,
  Statistic,
  ProcessStep,
  FAQItem,
  SocialLink,
} from '@/types';

// ==========================================
// Navigation
// ==========================================
export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Kontak', href: '#kontak' },
];

// ==========================================
// Services
// ==========================================
export const services: Service[] = [
  {
    icon: Heart,
    title: 'Konsultasi Pribadi',
    description:
      'Sesi konsultasi one-on-one untuk membantu Anda mengenali potensi diri, mengatasi tantangan pribadi, dan merancang masa depan yang lebih baik.',
  },
  {
    icon: Users,
    title: 'Konsultasi Hubungan',
    description:
      'Bimbingan profesional untuk membangun dan memperkuat hubungan dengan pasangan, keluarga, maupun rekan kerja secara harmonis.',
  },
  {
    icon: Briefcase,
    title: 'Konsultasi Karier',
    description:
      'Rencanakan jalur karier Anda dengan strategi yang tepat. Dapatkan panduan dalam pengambilan keputusan dan pengembangan profesional.',
  },
  {
    icon: Home,
    title: 'Konsultasi Keluarga',
    description:
      'Ciptakan keharmonisan rumah tangga melalui pendekatan komunikasi efektif, manajemen konflik, dan penguatan ikatan keluarga.',
  },
  {
    icon: Building2,
    title: 'Konsultasi Bisnis',
    description:
      'Solusi strategis untuk pengembangan bisnis Anda — dari perencanaan, inovasi, hingga peningkatan kinerja dan pertumbuhan berkelanjutan.',
  },
  {
    icon: TrendingUp,
    title: 'Pengembangan Diri',
    description:
      'Tingkatkan kualitas diri melalui program pengembangan potensi, manajemen waktu, kecerdasan emosional, dan pencapaian tujuan hidup.',
  },
];

// ==========================================
// Advantages
// ==========================================
export const advantages: Advantage[] = [
  {
    icon: ShieldCheck,
    title: 'Rahasia Terjamin',
    description:
      'Setiap sesi konsultasi dijaga kerahasiaannya dengan standar etika profesional tertinggi.',
  },
  {
    icon: Award,
    title: 'Berpengalaman',
    description:
      'Didukung oleh konsultan berpengalaman lebih dari 5 tahun di bidang konsultasi profesional.',
  },
  {
    icon: UserCheck,
    title: 'Pendekatan Personal',
    description:
      'Setiap klien mendapat pendekatan yang disesuaikan dengan kebutuhan dan kondisi unik mereka.',
  },
  {
    icon: CalendarClock,
    title: 'Jadwal Fleksibel',
    description:
      'Pilih jadwal konsultasi yang paling sesuai dengan kesibukan dan kenyamanan Anda.',
  },
  {
    icon: Sofa,
    title: 'Konsultasi Nyaman',
    description:
      'Suasana konsultasi yang hangat dan nyaman, baik secara tatap muka maupun online.',
  },
  {
    icon: Zap,
    title: 'Respon Cepat',
    description:
      'Tim kami siap merespons pertanyaan dan kebutuhan Anda dalam waktu singkat.',
  },
];

// ==========================================
// Statistics
// ==========================================
export const statistics: Statistic[] = [
  { value: 500, suffix: '+', label: 'Klien Dibantu' },
  { value: 300, suffix: '+', label: 'Sesi Konsultasi' },
  { value: 5, suffix: '+', label: 'Tahun Pengalaman' },
  { value: 98, suffix: '%', label: 'Tingkat Kepuasan' },
];

// ==========================================
// Process Steps
// ==========================================
export const processSteps: ProcessStep[] = [
  {
    icon: MessageCircle,
    title: 'Hubungi Admin',
    description:
      'Kirim pesan melalui WhatsApp atau formulir kontak kami untuk memulai konsultasi.',
    step: 1,
  },
  {
    icon: CalendarDays,
    title: 'Tentukan Jadwal',
    description:
      'Pilih jadwal sesi yang paling nyaman bagi Anda, kami fleksibel menyesuaikan.',
    step: 2,
  },
  {
    icon: Video,
    title: 'Sesi Konsultasi',
    description:
      'Lakukan sesi konsultasi secara tatap muka atau online dengan konsultan kami.',
    step: 3,
  },
  {
    icon: HeartHandshake,
    title: 'Pendampingan',
    description:
      'Dapatkan pendampingan berkelanjutan untuk mendukung perjalanan pengembangan diri Anda.',
    step: 4,
  },
];

// ==========================================
// FAQ
// ==========================================
export const faqItems: FAQItem[] = [
  {
    question: 'Apakah konsultasi bersifat rahasia?',
    answer:
      'Ya, seluruh sesi konsultasi bersifat sangat rahasia. Kami menjunjung tinggi etika profesional dan privasi klien. Semua informasi yang Anda sampaikan tidak akan dibagikan kepada pihak manapun tanpa persetujuan Anda.',
  },
  {
    question: 'Bagaimana cara membuat janji konsultasi?',
    answer:
      'Anda dapat menghubungi kami melalui WhatsApp, formulir kontak di website, atau media sosial kami. Tim admin kami akan membantu Anda menentukan jadwal yang paling sesuai dengan kebutuhan Anda.',
  },
  {
    question: 'Apakah tersedia konsultasi online?',
    answer:
      'Tentu! Kami menyediakan layanan konsultasi online melalui video call (Zoom/Google Meet). Sesi online memiliki kualitas yang sama dengan sesi tatap muka dan bisa dilakukan dari mana saja.',
  },
  {
    question: 'Berapa lama durasi satu sesi konsultasi?',
    answer:
      'Satu sesi konsultasi standar berdurasi sekitar 60–90 menit. Untuk sesi pertama, biasanya memerlukan waktu lebih lama sekitar 90–120 menit agar konsultan dapat memahami kondisi Anda secara menyeluruh.',
  },
  {
    question: 'Apakah ada program pendampingan jangka panjang?',
    answer:
      'Ya, kami menawarkan program pendampingan jangka panjang yang dirancang khusus untuk mendukung pertumbuhan dan pengembangan diri Anda secara berkelanjutan. Program ini mencakup sesi rutin dan evaluasi berkala.',
  },
  {
    question: 'Berapa biaya konsultasi?',
    answer:
      'Biaya konsultasi bervariasi tergantung jenis layanan dan durasi sesi. Silakan hubungi admin kami untuk informasi lengkap mengenai paket dan harga. Kami juga menyediakan paket spesial untuk konsultasi berkelanjutan.',
  },
];

// ==========================================
// Social Links
// ==========================================
export const socialLinks: SocialLink[] = [
  { icon: Globe, href: '#', label: 'Website' },
  { icon: MessageSquare, href: '#', label: 'WhatsApp' },
  { icon: AtSign, href: '#', label: 'Threads' },
  { icon: Mail, href: 'mailto:info@vkonsultan.com', label: 'Email' },
];
