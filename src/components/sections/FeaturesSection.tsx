'use client';

import { useState } from 'react';
import { featureCategories } from '@/data/features';
import { analytics } from '@/lib/analytics';

const tabImages: Record<string, { src: string; alt: string }> = {
  safety: {
    src: '/images/grand-vitara-safety.png',
    alt: 'Grand Vitara 6 airbag layout — dual front, side and curtain airbags across all seating positions'
  },
  exterior: {
    src: '/images/grand-vitara-exterior-detail.png',
    alt: 'Grand Vitara front exterior — LED projector headlamps, bold grille and aerodynamic body'
  },
  interior: {
    src: '/images/grand-vitara-interior-detail.png',
    alt: 'Grand Vitara interior — 9-inch SmartPlay Pro+ touchscreen, dual-zone climate and leatherette seats'
  },
  technology: {
    src: '/images/grand-vitara-tech-detail.png',
    alt: 'Grand Vitara head-up display and connected car technology — Suzuki Connect integration'
  },
  comfort: {
    src: '/images/grand-vitara-comfort-detail.png',
    alt: 'Grand Vitara comfort and convenience — ventilated front seats, wireless charging dock and auto climate control'
  }
};

export default function FeaturesSection() {
  const [activeTab, setActiveTab] = useState(featureCategories[0].id);

  const handleTabChange = (tabId: string, label: string) => {
    setActiveTab(tabId);
    analytics.tabSwitch('features', label);
  };

  return (
    <section className="section-container" id="features">
      <div className="text-center md:text-left mb-8">
        <h2 className="section-title">Grand Vitara Features & Equipment</h2>
        <p className="section-subtitle">
          Explore cabin convenience, design highlights, active technology systems, and safety features available in Maruti Suzuki\'s flagship SUV.
        </p>
      </div>

      {/* Tabs list */}
      <div className="flex overflow-x-auto gap-2 pb-4 scrollbar-thin border-b border-gray-200 mb-8">
        {featureCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleTabChange(cat.id, cat.name)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === cat.id
                ? 'bg-primary text-white shadow-sm'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Panels */}
      <div className="relative">
        {featureCategories.map((cat) => (
          <div
            key={cat.id}
            className={`transition-opacity duration-300 ${
              activeTab === cat.id ? 'block opacity-100' : 'hidden md:hidden'
            }`}
            style={activeTab !== cat.id ? { display: 'none' } : {}}
            aria-hidden={activeTab !== cat.id}
          >
            {tabImages[cat.id] && (
              <img
                src={tabImages[cat.id].src}
                alt={tabImages[cat.id].alt}
                width={800}
                height={400}
                className="w-full rounded-xl object-cover mb-6 aspect-[21/9]"
                loading="lazy"
              />
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cat.features.map((feature) => (
                <div
                  key={feature.id}
                  className="card p-6 flex flex-col justify-between hover:border-gray-300"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center text-xl">
                      {feature.icon}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-gray-900 text-base">{feature.name}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Availability</span>
                    <span className="text-[10px] text-blue-600 font-semibold bg-blue-50 px-2.5 py-0.5 rounded-full">
                      {feature.availableIn}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Crawl fallback for search engines */}
      <div className="sr-only" aria-hidden="true">
        {featureCategories.map((cat) => (
          <div key={`crawl-features-${cat.id}`}>
            <h3>{cat.name}</h3>
            <ul>
              {cat.features.map((feature) => (
                <li key={`crawl-f-${feature.id}`}>
                  <strong>{feature.name}:</strong> {feature.description} (Availability: {feature.availableIn})
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
