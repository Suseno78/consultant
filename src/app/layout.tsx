import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Konsultan Spiritual — Temukan Ketenangan dan Solusi',
  description:
    'Layanan konsultasi spiritual profesional yang membantu Anda menemukan ketenangan batin, kejelasan hidup, dan solusi melalui pendekatan holistik. Rahasia terjamin, berpengalaman lebih dari 5 tahun.',
  keywords: [
    'konsultan spiritual',
    'konsultasi spiritual',
    'bimbingan spiritual',
    'ketenangan batin',
    'konseling',
    'pendampingan spiritual',
  ],
  authors: [{ name: 'Konsultan Spiritual' }],
  openGraph: {
    title: 'Konsultan Spiritual — Temukan Ketenangan dan Solusi',
    description:
      'Layanan konsultasi spiritual profesional yang membantu Anda menemukan ketenangan batin dan kejelasan hidup.',
    type: 'website',
    locale: 'id_ID',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
