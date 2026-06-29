'use client';

import { useState } from 'react';
import { variants, type Variant } from '@/data/variants';
import { analytics } from '@/lib/analytics';

export default function VariantExplorer() {
  const [fuelFilter, setFuelFilter] = useState<'All' | 'Petrol' | 'Hybrid' | 'CNG'>('All');
  const [sortKey, setSortKey] = useState<'price-asc' | 'price-desc' | 'mileage-desc'>('price-asc');

  const filteredVariants = variants
    .filter((v) => fuelFilter === 'All' || v.fuelType === fuelFilter)
    .sort((a, b) => {
      if (sortKey === 'price-asc') return a.price - b.price;
      if (sortKey === 'price-desc') return b.price - a.price;
      if (sortKey === 'mileage-desc') return b.mileage - a.mileage;
      return 0;
    });

  const handleFuelFilter = (filter: 'All' | 'Petrol' | 'Hybrid' | 'CNG') => {
    setFuelFilter(filter);
    analytics.variantFilter('fuel_type', filter);
  };

  const handleSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const key = e.target.value as 'price-asc' | 'price-desc' | 'mileage-desc';
    setSortKey(key);
  };

  return (
    <section className="section-container" id="variants">
      <div className="text-center md:text-left mb-8">
        <h2 className="section-title">Grand Vitara Variants & Pricing</h2>
        <p className="section-subtitle">
          Compare ex-showroom pricing, engine displacement, transmission systems, and ARAI certified mileage across all 19 variants.
        </p>
      </div>

      {/* Filter and Sort bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-150">
        {/* Fuel filter tabs */}
        <div className="flex gap-2">
          {(['All', 'Petrol', 'Hybrid', 'CNG'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => handleFuelFilter(filter)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors border cursor-pointer ${
                fuelFilter === filter
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-white border-gray-250 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Sort and Count */}
        <div className="flex items-center gap-3 justify-between sm:justify-end">
          <span className="text-xs text-gray-500 font-medium">
            Showing {filteredVariants.length} of {variants.length} Variants
          </span>
          <select
            value={sortKey}
            onChange={handleSort}
            className="px-3 py-2 border border-gray-250 rounded-lg text-xs font-semibold bg-white text-gray-700 focus:ring-2 focus:ring-blue-500/20"
            aria-label="Sort variants"
          >
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="mileage-desc">Mileage: High to Low</option>
          </select>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block card overflow-hidden">
        <table className="spec-table border-none">
          <thead>
            <tr>
              <th>Variant Name</th>
              <th>Fuel Format</th>
              <th>Engine Details</th>
              <th>Transmission</th>
              <th>Drivetrain</th>
              <th>Mileage (ARAI)</th>
              <th className="text-right">Ex-Showroom Price</th>
            </tr>
          </thead>
          <tbody>
            {filteredVariants.map((variant) => (
              <tr key={variant.id} className="hover:bg-gray-50 transition-colors">
                <td className="font-bold text-gray-900">{variant.name}</td>
                <td>
                  <span
                    className={`badge ${
                      variant.fuelType === 'Petrol'
                        ? 'badge-petrol'
                        : variant.fuelType === 'Hybrid'
                        ? 'badge-hybrid'
                        : 'badge-cng'
                    }`}
                  >
                    {variant.fuelType}
                  </span>
                </td>
                <td className="text-xs text-gray-650">{variant.engine}</td>
                <td className="text-xs text-gray-700 font-medium">{variant.transmission}</td>
                <td>
                  <span className={`badge ${variant.drivetrain === 'AWD' ? 'badge-awd' : 'bg-gray-100 text-gray-500'}`}>
                    {variant.drivetrain}
                  </span>
                </td>
                <td className="font-semibold text-gray-950">
                  {variant.mileage} {variant.mileageUnit}
                </td>
                <td className="text-right font-extrabold text-blue-600 text-sm">
                  {variant.priceFormatted}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Grid View */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {filteredVariants.map((variant) => (
          <div key={variant.id} className="card p-5 space-y-4 hover:border-blue-400">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-extrabold text-gray-950 text-base leading-tight">{variant.name}</h3>
                <p className="text-xs text-gray-400 mt-1">{variant.engine}</p>
              </div>
              <span
                className={`badge ${
                  variant.fuelType === 'Petrol'
                    ? 'badge-petrol'
                    : variant.fuelType === 'Hybrid'
                    ? 'badge-hybrid'
                    : 'badge-cng'
                }`}
              >
                {variant.fuelType}
              </span>
            </div>
            
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-gray-100 text-xs">
              <div>
                <span className="block text-gray-400 font-medium mb-0.5">Gearbox</span>
                <span className="font-bold text-gray-800">{variant.transmission}</span>
              </div>
              <div>
                <span className="block text-gray-400 font-medium mb-0.5">Drivetrain</span>
                <span className="font-bold text-gray-800">{variant.drivetrain}</span>
              </div>
              <div>
                <span className="block text-gray-400 font-medium mb-0.5">Mileage</span>
                <span className="font-bold text-gray-800">{variant.mileage} {variant.mileageUnit.replace('/kg', 'kg')}</span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500 font-medium">Ex-Showroom Cost</span>
              <span className="text-lg font-black text-blue-600">{variant.priceFormatted}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
