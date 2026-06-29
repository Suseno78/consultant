import {
  Heart,
  Users,
  Briefcase,
  Home,
  Sparkles,
  Monitor,
  ShieldCheck,
  Award,
  UserCheck,
  CalendarClock,
  Sofa,
  Zap,
  MessageCircle,
  CalendarDays,
  Video,
  HandHeart,
  Instagram,
  Facebook,
  Twitter,
  Mail,
} from 'lucide-react';
import type {
  NavItem,
  Service,
  Advantage,
  Statistic,
  ProcessStep,
  Testimonial,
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
  { label: 'Testimoni', href: '#testimoni' },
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
      'Sesi konsultasi one-on-one untuk membantu Anda menemukan ketenangan batin, mengatasi kecemasan, dan menemukan arah hidup yang lebih jelas.',
  },
  {
    icon: Users,
    title: 'Konsultasi Hubungan',
    description:
      'Bimbingan spiritual untuk memperbaiki dan memperkuat hubungan Anda dengan pasangan, keluarga, maupun orang terdekat.',
  },
  {
    icon: Briefcase,
    title: 'Konsultasi Karier',
    description:
      'Temukan keselarasan antara panggilan jiwa dan jalur karier Anda. Kami bantu Anda mengambil keputusan besar dengan penuh keyakinan.',
  },
  {
    icon: Home,
    title: 'Konsultasi Keluarga',
    description:
      'Harmonisasi kehidupan keluarga melalui pendekatan spiritual yang penuh kasih, pengertian, dan kebijaksanaan.',
  },
  {
    icon: Sparkles,
    title: 'Pendampingan Spiritual',
    description:
      'Program pendampingan jangka panjang untuk pertumbuhan spiritual berkelanjutan dan transformasi hidup yang bermakna.',
  },
  {
    icon: Monitor,
    title: 'Sesi Online',
    description:
      'Konsultasi dari mana saja melalui video call. Nyaman, fleksibel, dan tetap efektif seperti sesi tatap muka.',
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
      'Didukung oleh konsultan berpengalaman lebih dari 5 tahun di bidang konsultasi spiritual.',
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
    icon: HandHeart,
    title: 'Pendampingan',
    description:
      'Dapatkan pendampingan berkelanjutan untuk mendukung perjalanan spiritual Anda.',
    step: 4,
  },
];

// ==========================================
// Testimonials
// ==========================================
export const testimonials: Testimonial[] = [
  {
    name: 'Rina Kartika',
    profession: 'Pengusaha',
    rating: 5,
    comment:
      'Saya merasakan perubahan besar setelah beberapa sesi konsultasi. Konsultan sangat memahami kondisi saya dan memberikan bimbingan yang tepat. Hidup saya terasa lebih tenang dan terarah.',
    avatar: 'RK',
  },
  {
    name: 'Ahmad Fauzi',
    profession: 'Dosen',
    rating: 5,
    comment:
      'Pendekatan spiritual yang diberikan sangat berbeda dan menyentuh. Saya merasa didengar dan dipahami. Sangat merekomendasikan untuk siapa saja yang sedang mencari ketenangan.',
    avatar: 'AF',
  },
  {
    name: 'Sinta Dewi',
    profession: 'Ibu Rumah Tangga',
    rating: 5,
    comment:
      'Konsultasi ini membantu saya memahami diri sendiri lebih baik. Hubungan dengan keluarga membaik drastis. Terima kasih atas bimbingannya yang penuh empati.',
    avatar: 'SD',
  },
  {
    name: 'Budi Prasetyo',
    profession: 'Manager IT',
    rating: 5,
    comment:
      'Awalnya skeptis, tapi setelah mencoba sesi pertama, saya langsung merasakan dampak positifnya. Tekanan kerja yang saya rasakan menjadi jauh lebih ringan.',
    avatar: 'BP',
  },
  {
    name: 'Maya Anggraini',
    profession: 'Desainer Grafis',
    rating: 5,
    comment:
      'Sesi online-nya sangat nyaman dan profesional. Saya bisa berkonsultasi dari rumah tanpa merasa canggung. Kualitasnya sama seperti tatap muka langsung.',
    avatar: 'MA',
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
      'Ya, kami menawarkan program pendampingan spiritual jangka panjang yang dirancang khusus untuk mendukung pertumbuhan dan transformasi hidup Anda secara berkelanjutan. Program ini mencakup sesi rutin dan evaluasi berkala.',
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
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Mail, href: 'mailto:info@konsultanspiritual.com', label: 'Email' },
];
