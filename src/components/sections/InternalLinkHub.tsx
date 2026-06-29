'use client';

import { analytics } from '@/lib/analytics';

export default function InternalLinkHub() {
  const hubs = [
    { label: 'Technical Specifications', href: '#specifications', desc: 'Engine performance, dimensions, capacities, brakes, and tyre sizes.', icon: '⚙️' },
    { label: 'Variants & Prices', href: '#variants', desc: 'Detailed price list and mileage data for all 19 configurations.', icon: '🏷️' },
    { label: 'Feature Directory', href: '#features', desc: 'Safety features, comfort convenience, and cabin equipment guides.', icon: '🎛️' },
    { label: 'Competitor Comparisons', href: '#comparisons', desc: 'Side-by-side matrices against Creta, Seltos, Elevate, and Taigun.', icon: '⚔️' },
    { label: 'Reviews & Ratings', href: '#reviews', desc: 'Expert scorecards, user sentiment analysis, and balanced pros/cons.', icon: '⭐' },
    { label: 'Ownership & Service', href: '#ownership', desc: 'Warranty details, free/paid schedules, and RSA coverage guides.', icon: '🔧' },
    { label: 'Frequently Asked Questions', href: '#faq', desc: '30+ quick answer queries concerning buying decisions.', icon: '❓' },
    { label: 'People Also Ask', href: '#people-also-ask', desc: 'Common search query answers styled after search engine questions.', icon: '🔍' },
  ];

  const handleLinkClick = (label: string, href: string) => {
    analytics.internalLinkClick(label, href);
  };

  return (
    <section className="section-container" id="tools">
      <div className="text-center md:text-left mb-10">
        <h2 className="section-title">Explore More Details</h2>
        <p className="section-subtitle">
          Jump directly to specific review metrics, specification categories, and data guides using our directory hub.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {hubs.map((hub) => (
          <a
            key={hub.label}
            href={hub.href}
            onClick={() => handleLinkClick(hub.label, hub.href)}
            className="card p-6 flex flex-col justify-between hover:border-blue-500 group transition-all"
          >
            <div className="space-y-3">
              <span className="text-2xl block" role="img" aria-label={hub.label}>{hub.icon}</span>
              <h3 className="font-extrabold text-gray-900 text-sm sm:text-base group-hover:text-blue-600 transition-colors">
                {hub.label}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">{hub.desc}</p>
            </div>
            <div className="text-blue-600 font-bold text-xs flex items-center gap-1 mt-4 pt-3 border-t border-gray-100">
              <span>View Section</span>
              <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
