'use client';

import { useState } from 'react';
import { specificationCategories } from '@/data/specifications';
import { analytics } from '@/lib/analytics';

export default function SpecificationsSection() {
  const [activeTab, setActiveTab] = useState(specificationCategories[0].id);

  const handleTabChange = (tabId: string, label: string) => {
    setActiveTab(tabId);
    analytics.tabSwitch('specifications', label);
  };

  return (
    <section className="section-container bg-surface-alt/50 border-y border-gray-100 rounded-3xl my-10" id="specifications">
      <div className="text-center md:text-left mb-8">
        <h2 className="section-title">Maruti Suzuki Grand Vitara Specifications</h2>
        <p className="section-subtitle">
          Complete, verified technical specifications across all engine options, dimensions, capacities, and running gear.
        </p>
      </div>

      {/* Tabs Container */}
      <div className="flex overflow-x-auto gap-2 pb-4 scrollbar-thin border-b border-gray-200 mb-6">
        {specificationCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleTabChange(cat.id, cat.label)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors border cursor-pointer ${
              activeTab === cat.id
                ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Specifications Panels */}
      <div className="relative">
        {specificationCategories.map((cat) => (
          <div
            key={cat.id}
            className={`transition-opacity duration-300 ${
              activeTab === cat.id ? 'block opacity-100' : 'hidden md:hidden'
            }`}
            style={activeTab !== cat.id ? { display: 'none' } : {}}
            aria-hidden={activeTab !== cat.id}
          >
            <div className="card p-6 overflow-hidden">
              <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>{cat.icon}</span>
                <span>Detailed {cat.label} Specs</span>
              </h3>
              
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Specification Parameter</th>
                    <th>Official Certified Value</th>
                  </tr>
                </thead>
                <tbody>
                  {cat.specs.map((spec) => (
                    <tr key={spec.label}>
                      <td className="spec-label">{spec.label}</td>
                      <td className="spec-value">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
      
      {/* Fallback hidden container rendering ALL data for search engines */}
      <div className="sr-only" aria-hidden="true">
        {specificationCategories.map((cat) => (
          <div key={`crawl-${cat.id}`}>
            <h3>{cat.label}</h3>
            <ul>
              {cat.specs.map((spec) => (
                <li key={`crawl-item-${spec.label}`}>
                  <strong>{spec.label}:</strong> {spec.value}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
