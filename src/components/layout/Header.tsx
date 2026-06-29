'use client';

import { useState, useEffect } from 'react';
import { siteConfig } from '@/config/site';
import { analytics } from '@/lib/analytics';
import BookTestDriveForm from '@/components/forms/BookTestDrive';
import FindDealerForm from '@/components/forms/FindDealer';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTestDrive, setShowTestDrive] = useState(false);
  const [showDealer, setShowDealer] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (label: string, href: string) => {
    setMobileMenuOpen(false);
    analytics.internalLinkClick(label, href);
  };

  const handleCTAClick = (type: 'book_test_drive' | 'find_dealer') => {
    analytics.ctaClick(type, 'header');
    if (type === 'book_test_drive') {
      setShowTestDrive(true);
    } else {
      setShowDealer(true);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-gray-100 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2" aria-label="Grand Vitara Specs Homepage">
            <svg className="w-32 h-10" viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="4" width="32" height="32" rx="8" fill="url(#logoGradHeader)"/>
              <text x="7" y="28" fontFamily="Inter, system-ui, sans-serif" fontWeight="800" fontSize="18" fill="white">GV</text>
              <text x="40" y="19" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fontSize="16" fill={isScrolled ? '#0A1628' : '#0A1628'}>Grand Vitara</text>
              <text x="40" y="33" fontFamily="Inter, system-ui, sans-serif" fontWeight="500" fontSize="11" fill="#64748B">SPECS</text>
              <defs>
                <linearGradient id="logoGradHeader" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2563EB"/>
                  <stop offset="100%" stopColor="#818CF8"/>
                </linearGradient>
              </defs>
            </svg>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {siteConfig.nav.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => handleNavClick(link.label, link.href)}
                className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => handleCTAClick('find_dealer')}
              className="btn-secondary py-2 text-xs"
            >
              {siteConfig.cta.dealer.label}
            </button>
            <button
              onClick={() => handleCTAClick('book_test_drive')}
              className="btn-primary py-2 text-xs"
            >
              {siteConfig.cta.testDrive.label}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => handleCTAClick('book_test_drive')}
              className="btn-primary py-1.5 px-3 text-xs"
            >
              Book Test
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 hover:text-blue-600 transition-colors"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileMenuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 p-4 animate-scale-in">
            <nav className="flex flex-col gap-3 mb-4" aria-label="Mobile navigation">
              {siteConfig.nav.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => handleNavClick(link.label, link.href)}
                  className="px-3 py-2 text-base font-semibold text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleCTAClick('find_dealer');
                }}
                className="w-full btn-secondary py-2.5 text-sm"
              >
                {siteConfig.cta.dealer.label}
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleCTAClick('book_test_drive');
                }}
                className="w-full btn-primary py-2.5 text-sm"
              >
                {siteConfig.cta.testDrive.label}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Forms Modals */}
      {showTestDrive && <BookTestDriveForm onClose={() => setShowTestDrive(false)} />}
      {showDealer && <FindDealerForm onClose={() => setShowDealer(false)} />}
    </>
  );
}
