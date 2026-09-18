import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import NoiseOverlay from '@/components/ui/NoiseOverlay';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://roshangowda.dev'),
  title: 'Roshan Gowda RM | Software Engineer — Backend, DevOps & AI Systems',
  description:
    'Portfolio of Roshan Gowda RM — Software Engineer specializing in high-throughput Python/FastAPI backends, production Docker & Kubernetes DevOps, and applied AI/RAG architectures.',
  keywords: [
    'Roshan Gowda RM',
    'Roshan Gowda',
    'Software Engineer',
    'Backend Engineer',
    'Full-Stack Developer',
    'DevOps Engineer',
    'FastAPI',
    'Docker',
    'Kubernetes',
    'FAISS',
    'RAG',
    'Malnad College of Engineering',
  ],
  authors: [{ name: 'Roshan Gowda RM', url: 'https://github.com/RoshanGowdaR' }],
  creator: 'Roshan Gowda RM',
  openGraph: {
    title: 'Roshan Gowda RM | Software Engineer Portfolio',
    description:
      'Engineering high-throughput backends, resilient cloud systems, and applied AI products.',
    url: 'https://roshangowda.dev',
    siteName: 'Roshan Gowda RM Portfolio',
    images: [
      {
        url: '/profile.jpg',
        width: 800,
        height: 800,
        alt: 'Roshan Gowda RM',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roshan Gowda RM | Software Engineer',
    description:
      'Engineering high-throughput backends, resilient cloud systems, and applied AI products.',
    images: ['/profile.jpg'],
  },
  icons: {
    icon: '/profile.jpg',
    apple: '/profile.jpg',
  },
};

export const viewport: Viewport = {
  themeColor: '#05070c',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} font-sans bg-[#05070c] text-slate-100 min-h-screen antialiased selection:bg-emerald-500/30 selection:text-white`}>
        {/* Ambient Aurora Orbs */}
        <div className="ambient-aurora" aria-hidden="true">
          <div className="aurora-orb aurora-orb-1" />
          <div className="aurora-orb aurora-orb-2" />
          <div className="aurora-orb aurora-orb-3" />
        </div>
        <div className="bg-tech-grid" aria-hidden="true" />
        <NoiseOverlay />
        <div className="relative flex min-h-screen flex-col z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
