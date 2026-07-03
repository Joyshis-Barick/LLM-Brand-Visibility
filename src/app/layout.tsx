import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { siteConfig, getCanonicalUrl } from '@/config/site';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import ScrollTracker from '@/components/ScrollTracker';
import AIChatbot from '@/components/layout/AIChatbot';
import { GoogleAnalyticsScript } from '@/lib/analytics';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const viewport: Viewport = {
  themeColor: '#0A1628',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'Maruti Suzuki Grand Vitara',
    'Grand Vitara specifications',
    'Grand Vitara price 2026',
    'Grand Vitara mileage',
    'Grand Vitara dimensions',
    'Grand Vitara features',
    'Grand Vitara AllGrip AWD',
    'Grand Vitara hybrid',
    'Grand Vitara vs Creta',
    'NEXA Grand Vitara specs',
  ],
  alternates: {
    canonical: getCanonicalUrl(),
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: getCanonicalUrl(),
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/images/grand-vitara-hero.png`,
        width: 1200,
        height: 630,
        alt: 'Maruti Suzuki Grand Vitara C-SUV',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [`${siteConfig.url}/images/grand-vitara-hero.png`],
    creator: siteConfig.social.twitter,
  },
  verification: {
    google: siteConfig.analytics.gscVerification || undefined,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        {/* Google Analytics 4 Script */}
        <GoogleAnalyticsScript />
      </head>
      <body className="font-sans antialiased text-gray-900 bg-white min-h-screen flex flex-col justify-between pt-16">
        {/* Accessibility skip to content link */}
        <a href="#main-content" className="skip-to-content">
          Skip to Main Content
        </a>

        {/* Global sticky navigation */}
        <Header />

        {/* Dynamic breadcrumb navigation */}
        <Breadcrumb />

        {/* Page Content */}
        <div id="main-content" className="flex-grow">
          {children}
        </div>

        {/* Multi-column structured footer */}
        <Footer />

        {/* Client-side scroll telemetry tracker */}
        <ScrollTracker />

        {/* Floating AI chatbot assistant */}
        <AIChatbot />
      </body>
    </html>
  );
}
