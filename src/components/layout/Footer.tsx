import { siteConfig } from '@/config/site';

export default function Footer() {
  return (
    <footer className="bg-primary text-gray-400 border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-gray-800">
          
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <svg className="w-32 h-10" viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0" y="4" width="32" height="32" rx="8" fill="url(#logoGradFooter)"/>
                <text x="7" y="28" fontFamily="Inter, system-ui, sans-serif" fontWeight="800" fontSize="18" fill="white">GV</text>
                <text x="40" y="19" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fontSize="16" fill="white">Grand Vitara</text>
                <text x="40" y="33" fontFamily="Inter, system-ui, sans-serif" fontWeight="500" fontSize="11" fill="#94A3B8">SPECS</text>
                <defs>
                  <linearGradient id="logoGradFooter" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2563EB"/>
                    <stop offset="100%" stopColor="#818CF8"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <p className="text-sm leading-relaxed">
              The ultimate source for Maruti Suzuki Grand Vitara technical specifications, fuel efficiency, variant prices, dimensions, features, safety metrics, and owner insights.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors" aria-label="NEXA Facebook page">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
              </a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors" aria-label="NEXA Instagram profile">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href={`https://twitter.com/${siteConfig.social.twitter.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors" aria-label="NEXA Twitter page">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Specs */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Quick Specs</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#specifications" className="hover:text-white transition-colors">Engine & Performance</a></li>
              <li><a href="#specifications" className="hover:text-white transition-colors">Dimensions & Capacity</a></li>
              <li><a href="#variants" className="hover:text-white transition-colors">Variant Prices</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Features & Equipment</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Expert Ratings</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Ownership</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#ownership" className="hover:text-white transition-colors">Maintenance Schedule</a></li>
              <li><a href="#ownership" className="hover:text-white transition-colors">Estimated Service Costs</a></li>
              <li><a href="#ownership" className="hover:text-white transition-colors">Warranty & Roadside Assistance</a></li>
              <li><a href="#comparisons" className="hover:text-white transition-colors">Creta & Seltos Comparison</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Real-world Mileage</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Pros & Cons</a></li>
            </ul>
          </div>

          {/* Column 4: Contact & Help */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact Support</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-blue-500">📞</span>
                <div>
                  <span className="block text-gray-500 text-xs">Customer Care Toll Free</span>
                  <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-white font-medium">{siteConfig.contact.phone}</a>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-500">📞</span>
                <div>
                  <span className="block text-gray-500 text-xs">NEXA Support Toll Free</span>
                  <a href={`tel:${siteConfig.contact.nexaPhone}`} className="hover:text-white font-medium">{siteConfig.contact.nexaPhone}</a>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-500">✉️</span>
                <div>
                  <span className="block text-gray-500 text-xs">Email Queries</span>
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white">{siteConfig.contact.email}</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer and Bottom copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="space-y-1 text-center md:text-left max-w-2xl">
            <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            <p className="text-gray-600">
              Disclaimer: This is an informational specifications research website. Specifications, colors, features, and prices mentioned here are indicative based on NEXA June 2026 data. Please check with your authorized local Maruti Suzuki NEXA dealership for final exact details.
            </p>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
