'use client';

import { useEffect } from 'react';

/**
 * Google Analytics 4 Integration
 * 
 * Tracking events:
 * - FAQ interactions (expand/collapse)
 * - Variant comparisons
 * - Internal link clicks
 * - CTA button clicks (Book Test Drive, Find Dealer)
 * - Tab switches (specs, features)
 * - Scroll depth
 */

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}

// GA4 Measurement ID from config
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX';

/** Initialize GA4 — called once from layout */
export function GoogleAnalyticsScript() {
  if (GA_ID === 'G-XXXXXXXXXX') return null;

  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', {
              page_title: document.title,
              page_location: window.location.href,
              send_page_view: true,
            });
          `,
        }}
      />
    </>
  );
}

/** Track custom events */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params);
  }
}

// Pre-defined event trackers
export const analytics = {
  /** Track FAQ interaction */
  faqOpen: (question: string) =>
    trackEvent('faq_interaction', {
      action: 'open',
      faq_question: question.slice(0, 100),
    }),

  faqClose: (question: string) =>
    trackEvent('faq_interaction', {
      action: 'close',
      faq_question: question.slice(0, 100),
    }),

  /** Track variant comparison */
  variantCompare: (variants: string[]) =>
    trackEvent('variant_compare', {
      variants: variants.join(' vs '),
      count: variants.length,
    }),

  /** Track variant filter */
  variantFilter: (filterType: string, filterValue: string) =>
    trackEvent('variant_filter', {
      filter_type: filterType,
      filter_value: filterValue,
    }),

  /** Track internal link click */
  internalLinkClick: (linkLabel: string, destination: string) =>
    trackEvent('internal_link_click', {
      link_label: linkLabel,
      destination: destination,
    }),

  /** Track CTA button click */
  ctaClick: (ctaType: 'book_test_drive' | 'find_dealer' | 'download_brochure', location: string) =>
    trackEvent('cta_click', {
      cta_type: ctaType,
      click_location: location,
    }),

  /** Track tab switch */
  tabSwitch: (section: string, tabName: string) =>
    trackEvent('tab_switch', {
      section: section,
      tab_name: tabName,
    }),

  /** Track comparison view */
  comparisonView: (competitor: string) =>
    trackEvent('comparison_view', {
      competitor: competitor,
    }),

  /** Track spec section view */
  sectionView: (sectionName: string) =>
    trackEvent('section_view', {
      section_name: sectionName,
    }),

  /** Track form submission */
  formSubmit: (formType: 'test_drive' | 'find_dealer', success: boolean) =>
    trackEvent('form_submit', {
      form_type: formType,
      success: success,
    }),

  /** Track scroll depth */
  scrollDepth: (percentage: number) =>
    trackEvent('scroll_depth', {
      depth_percentage: percentage,
    }),
};

/** Hook: Track scroll depth milestones */
export function useScrollTracking() {
  useEffect(() => {
    const milestones = [25, 50, 75, 100];
    const reached = new Set<number>();

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = Math.round((window.scrollY / scrollHeight) * 100);

      milestones.forEach((milestone) => {
        if (scrollPercent >= milestone && !reached.has(milestone)) {
          reached.add(milestone);
          analytics.scrollDepth(milestone);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
}
