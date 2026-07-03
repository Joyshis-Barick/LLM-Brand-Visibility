/**
 * Site Configuration
 * 
 * Central configuration file for the Grand Vitara Specs website.
 * Update SITE_URL when a real domain is purchased.
 * All canonical URLs throughout the site derive from this config.
 */

export const siteConfig = {
  /** Base URL — change this when a real domain is purchased */
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.grandvitaraspecs.com',

  /** Site name for branding and metadata */
  name: 'Grand Vitara Specs',
  shortName: 'GV Specs',

  /** Default metadata */
  title: 'Maruti Suzuki Grand Vitara Specifications, Features, Mileage & Dimensions',
  description:
    'Explore detailed Maruti Suzuki Grand Vitara specifications, features, variants, mileage, dimensions, safety ratings, ownership costs, reviews and comparisons. The most comprehensive Grand Vitara resource.',

  /** Open Graph defaults */
  ogImage: '/og-image.jpg',
  ogType: 'website' as const,

  /** Organization info (for schema.org) */
  organization: {
    name: 'Maruti Suzuki India Limited',
    brand: 'NEXA',
    url: 'https://www.nexaexperience.com',
    logo: '/logo.svg',
    sameAs: [
      'https://www.marutisuzuki.com',
      'https://www.nexaexperience.com',
      'https://www.facebook.com/nexaexperience',
      'https://www.instagram.com/nexaexperience',
      'https://twitter.com/nexaexperience',
      'https://www.youtube.com/@nexaexperience',
    ],
  },

  /** Vehicle info */
  vehicle: {
    make: 'Maruti Suzuki',
    model: 'Grand Vitara',
    year: 2026,
    launchYear: 2022,
    bodyType: 'Mid-Size SUV',
    segment: 'C-SUV (Compact SUV)',
    salesChannel: 'NEXA',
  },

  /** Navigation links */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Specifications', href: '#specifications' },
    { label: 'Variants', href: '#variants' },
    { label: 'Features', href: '#features' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Comparisons', href: '#comparisons' },
    { label: 'Ownership', href: '#ownership' },
    { label: 'FAQ', href: '#faq' },
  ],

  /** CTA buttons */
  cta: {
    testDrive: { label: 'Book Test Drive', href: '#book-test-drive' },
    dealer: { label: 'Find Dealer', href: '#find-dealer' },
  },

  /** Analytics */
  analytics: {
    /** Google Analytics 4 Measurement ID — set via env var */
    gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX',
    /** Google Search Console verification — set via env var */
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || '',
  },

  /** Social links */
  social: {
    twitter: '@nexaexperience',
    facebook: 'https://www.facebook.com/nexaexperience',
    instagram: 'https://www.instagram.com/nexaexperience',
    youtube: 'https://www.youtube.com/@nexaexperience',
  },

  /** Contact */
  contact: {
    phone: '1800-102-1800',
    nexaPhone: '1800-102-6392',
    email: 'info@grandvitaraspecs.com',
  },
} as const;

/** Helper: Generate canonical URL for a given path */
export function getCanonicalUrl(path: string = '/'): string {
  const base = siteConfig.url.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

/** Helper: Generate full page title */
export function getPageTitle(pageTitle?: string): string {
  if (!pageTitle) return siteConfig.title;
  return `${pageTitle} | ${siteConfig.name}`;
}

export type SiteConfig = typeof siteConfig;
