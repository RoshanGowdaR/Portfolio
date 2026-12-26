import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_URL = 'https://roshangowda.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Roshan Gowda RM — Software Engineer',
  description:
    'Portfolio of Roshan Gowda RM — Computer Science undergraduate at Malnad College of Engineering (2027) building backend systems, full-stack web applications, applied AI/RAG workflows, and cloud DevOps pipelines.',
  keywords: [
    'Roshan Gowda RM',
    'Roshan Gowda',
    'Software Engineer',
    'Backend Engineer',
    'Full-Stack Developer',
    'DevOps',
    'FastAPI',
    'React',
    'Next.js',
    'Docker',
    'Kubernetes',
    'RAG',
    'Malnad College of Engineering',
  ],
  authors: [{ name: 'Roshan Gowda RM', url: 'https://github.com/RoshanGowdaR' }],
  creator: 'Roshan Gowda RM',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Roshan Gowda RM — Software Engineer',
    description:
      'Building software that turns ideas into real-world systems. Backend engineering, full-stack development, AI/RAG, and cloud infrastructure.',
    url: SITE_URL,
    siteName: 'Roshan Gowda RM',
    images: [
      {
        url: '/profile.jpg',
        width: 800,
        height: 800,
        alt: 'Portrait of Roshan Gowda RM',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roshan Gowda RM — Software Engineer',
    description:
      'Backend engineering, full-stack development, applied AI/RAG, and cloud infrastructure.',
    images: ['/profile.jpg'],
  },
  icons: {
    icon: '/profile.jpg',
    apple: '/profile.jpg',
  },
};

export const viewport: Viewport = {
  themeColor: '#F5F2EB',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-paper text-ink min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-ink focus:text-paper focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
