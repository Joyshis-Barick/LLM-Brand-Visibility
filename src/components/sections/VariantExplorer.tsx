'use client';

import { useState } from 'react';
import { variants, type Variant } from '@/data/variants';
import { analytics } from '@/lib/analytics';

// Features mapping for the interactive comparator
function getVariantFeatures(v: Variant) {
  const nameLower = v.name.toLowerCase();
  
  const has6Airbags = !nameLower.includes('sigma') && !nameLower.includes('delta');
  const hasSunroof = nameLower.includes('alpha') || nameLower.includes('zeta+');
  const has9Screen = nameLower.includes('zeta') || nameLower.includes('alpha');
  const has360Camera = nameLower.includes('alpha');
  const hasHUD = (nameLower.includes('plus') || nameLower.includes('zeta+')) && (nameLower.includes('zeta') || nameLower.includes('alpha'));
  const hasVentilation = nameLower.includes('alpha+');
  const hasAlloys = nameLower.includes('zeta') || nameLower.includes('alpha');
  const hasLeatherette = nameLower.includes('alpha') && !nameLower.includes('zeta');
  const hasWirelessCharger = nameLower.includes('zeta') || nameLower.includes('alpha');
  const hasSuzukiConnect = !nameLower.includes('sigma');

  return {
    airbags: has6Airbags ? '6 Airbags (Front, Side & Curtain)' : '2 Airbags (Dual Front)',
    sunroof: hasSunroof ? 'Panoramic Sunroof (Double Sliding)' : 'No Sunroof',
    screen: nameLower.includes('sigma') ? 'No Screen (Audio Provision Only)' : has9Screen ? '9-inch HD SmartPlay Pro+' : '7-inch SmartPlay Pro',
    camera: has360Camera ? '360-Degree View Camera' : nameLower.includes('sigma') ? 'No Camera (Rear Sensors Only)' : 'Reverse Parking Camera',
    hud: hasHUD ? 'Yes (Head-Up Display)' : 'No',
    ventilated: hasVentilation ? 'Yes (Ventilated Front Seats)' : 'No',
    charger: hasWirelessCharger ? 'Yes (Wireless Charging Dock)' : 'No',
    sound: nameLower.includes('sigma') ? 'No Speakers' : has9Screen ? '4 Speakers + 2 Tweeters (Arkamys sound)' : '4 Speakers',
    headlamps: (nameLower.includes('sigma') || nameLower.includes('delta')) && !nameLower.includes('plus') ? 'Bi-Halogen Projector Headlamps' : 'LED Projector Headlamps',
    wheels: hasAlloys ? '17-inch Dual-Tone Alloys' : '17-inch Steel Wheels with Covers',
    upholstery: hasLeatherette ? 'Premium Leatherette Seats' : 'Fabric Seats',
    suzukiConnect: hasSuzukiConnect ? 'Yes (40+ Connected Features)' : 'No',
  };
}

export default function VariantExplorer() {
  const [activeTab, setActiveTab] = useState<'list' | 'compare'>('list');
  const [fuelFilter, setFuelFilter] = useState<'All' | 'Petrol' | 'Hybrid' | 'CNG'>('All');
  const [sortKey, setSortKey] = useState<'price-asc' | 'price-desc' | 'mileage-desc'>('price-asc');

  // Side-by-side dropdown variant comparator state
  const [variantAId, setVariantAId] = useState(variants[0].id); // Sigma MT
  const [variantBId, setVariantBId] = useState(variants[1].id); // Delta MT

  const variantA = variants.find(v => v.id === variantAId) || variants[0];
  const variantB = variants.find(v => v.id === variantBId) || variants[1];

  const featuresA = getVariantFeatures(variantA);
  const featuresB = getVariantFeatures(variantB);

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

  const handleTabChange = (tab: 'list' | 'compare') => {
    setActiveTab(tab);
    analytics.tabSwitch('variant_explorer', tab);
  };

  return (
    <section className="section-container" id="variants">
      <div className="text-center md:text-left mb-8">
        <h2 className="section-title">Grand Vitara Variants & Pricing</h2>
        <p className="section-subtitle">
          Compare ex-showroom pricing, engine displacement, transmission systems, and certified features across all trims.
        </p>
      </div>

      {/* Tab Switcher - Both remain in HTML payload for 100% SEO/LLM visibility */}
      <div className="flex border-b border-gray-200 mb-8">
        <button
          onClick={() => handleTabChange('list')}
          className={`py-3 px-6 text-sm font-extrabold border-b-2 cursor-pointer transition-colors ${
            activeTab === 'list'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          Variant Price List
        </button>
        <button
          onClick={() => handleTabChange('compare')}
          className={`py-3 px-6 text-sm font-extrabold border-b-2 cursor-pointer transition-colors ${
            activeTab === 'compare'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          Side-by-Side Variant Comparator
        </button>
      </div>

      {/* ============================================================
         TAB 1: VARIANT PRICE LIST (SEO-indexed list)
         ============================================================ */}
      <div 
        className={activeTab === 'list' ? 'block' : 'hidden'}
        style={activeTab !== 'list' ? { display: 'none' } : {}}
      >
        {/* Filter and Sort bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-150">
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

          <div className="flex items-center gap-3 justify-between sm:justify-end">
            <span className="text-xs text-gray-500 font-medium">
              Showing {filteredVariants.length} of {variants.length} Variants
            </span>
            <select
              value={sortKey}
              onChange={handleSort}
              className="px-3 py-2 border border-gray-250 rounded-lg text-xs font-semibold bg-white text-gray-700 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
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
      </div>

      {/* ============================================================
         TAB 2: VARIANT COMPARATOR (Crawlable static structure + state)
         ============================================================ */}
      <div 
        className={activeTab === 'compare' ? 'block' : 'hidden'}
        style={activeTab !== 'compare' ? { display: 'none' } : {}}
      >
        {/* Dropdown selectors for variant A & B */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 bg-gray-50 p-6 rounded-2xl border border-gray-150">
          <div>
            <label htmlFor="variant-a-select" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Select Variant A
            </label>
            <select
              id="variant-a-select"
              value={variantAId}
              onChange={(e) => setVariantAId(e.target.value)}
              className="w-full bg-white border border-gray-200 text-gray-800 text-sm font-bold px-4 py-3 rounded-xl shadow-sm cursor-pointer outline-none focus:border-blue-500"
            >
              {variants.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.priceFormatted})
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="variant-b-select" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Select Variant B
            </label>
            <select
              id="variant-b-select"
              value={variantBId}
              onChange={(e) => setVariantBId(e.target.value)}
              className="w-full bg-white border border-gray-200 text-gray-800 text-sm font-bold px-4 py-3 rounded-xl shadow-sm cursor-pointer outline-none focus:border-blue-500"
            >
              {variants.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.priceFormatted})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Side-by-Side Comparison Matrix */}
        <div className="card overflow-hidden mb-10">
          <table className="spec-table border-none">
            <thead>
              <tr className="bg-gray-100/50">
                <th className="w-1/3">Feature Category</th>
                <th className="w-1/3 font-bold text-blue-900 bg-blue-50/50">{variantA.name}</th>
                <th className="w-1/3 font-bold text-gray-900">{variantB.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150 text-xs sm:text-sm">
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Ex-Showroom Price</td>
                <td className="py-3 px-4 text-blue-950 font-bold bg-blue-50/10">{variantA.priceFormatted}</td>
                <td className="py-3 px-4 text-gray-850 font-bold">{variantB.priceFormatted}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Powertrain Engine</td>
                <td className="py-3 px-4 text-gray-850 font-medium bg-blue-50/10">{variantA.engine}</td>
                <td className="py-3 px-4 text-gray-850 font-medium">{variantB.engine}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Fuel & Format</td>
                <td className="py-3 px-4 text-gray-850 font-semibold bg-blue-50/10">{variantA.fuelType}</td>
                <td className="py-3 px-4 text-gray-850 font-semibold">{variantB.fuelType}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Transmission System</td>
                <td className="py-3 px-4 text-gray-850 font-medium bg-blue-50/10">{variantA.transmission}</td>
                <td className="py-3 px-4 text-gray-850 font-medium">{variantB.transmission}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Drivetrain setup</td>
                <td className="py-3 px-4 text-gray-850 font-semibold bg-blue-50/10">{variantA.drivetrain}</td>
                <td className="py-3 px-4 text-gray-850 font-semibold">{variantB.drivetrain}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Certified Mileage</td>
                <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/10">{variantA.mileage} {variantA.mileageUnit}</td>
                <td className="py-3 px-4 text-gray-850 font-bold">{variantB.mileage} {variantB.mileageUnit}</td>
              </tr>
              {/* Feature Parameters */}
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Standard Airbags</td>
                <td className="py-3 px-4 text-gray-800 bg-blue-50/10">{featuresA.airbags}</td>
                <td className="py-3 px-4 text-gray-800">{featuresB.airbags}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Panoramic Sunroof</td>
                <td className="py-3 px-4 text-gray-800 bg-blue-50/10">{featuresA.sunroof}</td>
                <td className="py-3 px-4 text-gray-800">{featuresB.sunroof}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Infotainment Touchscreen</td>
                <td className="py-3 px-4 text-gray-800 bg-blue-50/10">{featuresA.screen}</td>
                <td className="py-3 px-4 text-gray-800">{featuresB.screen}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Sound Output System</td>
                <td className="py-3 px-4 text-gray-800 bg-blue-50/10">{featuresA.sound}</td>
                <td className="py-3 px-4 text-gray-800">{featuresB.sound}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">360-Degree Camera</td>
                <td className="py-3 px-4 text-gray-800 bg-blue-50/10">{featuresA.camera}</td>
                <td className="py-3 px-4 text-gray-800">{featuresB.camera}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Head-Up Display (HUD)</td>
                <td className="py-3 px-4 text-gray-800 bg-blue-50/10">{featuresA.hud}</td>
                <td className="py-3 px-4 text-gray-800">{featuresB.hud}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Ventilated Front Seats</td>
                <td className="py-3 px-4 text-gray-800 bg-blue-50/10">{featuresA.ventilated}</td>
                <td className="py-3 px-4 text-gray-800">{featuresB.ventilated}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Wireless Charging Dock</td>
                <td className="py-3 px-4 text-gray-800 bg-blue-50/10">{featuresA.charger}</td>
                <td className="py-3 px-4 text-gray-800">{featuresB.charger}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Seat Upholstery Material</td>
                <td className="py-3 px-4 text-gray-800 bg-blue-50/10">{featuresA.upholstery}</td>
                <td className="py-3 px-4 text-gray-800">{featuresB.upholstery}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Headlamp illumination</td>
                <td className="py-3 px-4 text-gray-800 bg-blue-50/10">{featuresA.headlamps}</td>
                <td className="py-3 px-4 text-gray-800">{featuresB.headlamps}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Wheels & Tyres</td>
                <td className="py-3 px-4 text-gray-800 bg-blue-50/10">{featuresA.wheels}</td>
                <td className="py-3 px-4 text-gray-800">{featuresB.wheels}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-500 font-medium">Suzuki Connect (40+ features)</td>
                <td className="py-3 px-4 text-gray-800 bg-blue-50/10">{featuresA.suzukiConnect}</td>
                <td className="py-3 px-4 text-gray-800">{featuresB.suzukiConnect}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Master Trim Comparison Table (For 100% LLM Crawlability of Variant differences) */}
        <div className="mt-12">
          <div className="mb-6">
            <h3 className="font-extrabold text-gray-900 text-lg">Master Trim Configuration Comparison</h3>
            <p className="text-xs text-gray-500 mt-1">
              Complete baseline comparison matrix showing feature additions across the six core product trims of the Grand Vitara.
            </p>
          </div>
          
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="spec-table border-none w-full text-left min-w-[800px]">
                <thead>
                  <tr className="bg-gray-100/50">
                    <th className="py-2.5 px-4 font-bold text-gray-500 text-xs uppercase">Trim Levels</th>
                    <th className="py-2.5 px-4 font-bold text-gray-800 text-xs uppercase">Sigma (Base)</th>
                    <th className="py-2.5 px-4 font-bold text-gray-850 text-xs uppercase">Delta (Mid)</th>
                    <th className="py-2.5 px-4 font-bold text-gray-850 text-xs uppercase">Zeta (High Mid)</th>
                    <th className="py-2.5 px-4 font-bold text-gray-850 text-xs uppercase">Alpha (Top-End)</th>
                    <th className="py-2.5 px-4 font-bold text-blue-900 bg-blue-50/20 text-xs uppercase">Zeta+ (Hybrid)</th>
                    <th className="py-2.5 px-4 font-bold text-blue-900 bg-blue-50/20 text-xs uppercase">Alpha+ (Hybrid Flagship)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                  <tr>
                    <td className="py-3 px-4 text-gray-500 font-bold">Price range (Ex-Sh)</td>
                    <td className="py-3 px-4 text-gray-800">₹10.77 Lakh</td>
                    <td className="py-3 px-4 text-gray-800">₹12.10L – ₹13.60L</td>
                    <td className="py-3 px-4 text-gray-800">₹13.70L – ₹15.20L</td>
                    <td className="py-3 px-4 text-gray-800">₹15.20L – ₹18.73L</td>
                    <td className="py-3 px-4 text-blue-950 font-bold bg-blue-50/5">₹17.99 Lakh</td>
                    <td className="py-3 px-4 text-blue-950 font-bold bg-blue-50/5">₹19.10L – ₹20.68L</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-500 font-medium">Powertrain options</td>
                    <td className="py-3 px-4 text-gray-700">1.5L Mild Hybrid</td>
                    <td className="py-3 px-4 text-gray-700">1.5L Mild Hybrid / CNG</td>
                    <td className="py-3 px-4 text-gray-700">1.5L Mild Hybrid / CNG</td>
                    <td className="py-3 px-4 text-gray-700">1.5L Mild Hybrid (FWD/AWD)</td>
                    <td className="py-3 px-4 text-gray-700 bg-blue-50/5">1.5L Intelligent Hybrid</td>
                    <td className="py-3 px-4 text-gray-700 bg-blue-50/5">1.5L Intelligent Hybrid</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-500 font-medium">Transmissions</td>
                    <td className="py-3 px-4 text-gray-700">5-Speed MT</td>
                    <td className="py-3 px-4 text-gray-700">5MT / 6-Speed AT</td>
                    <td className="py-3 px-4 text-gray-700">5MT / 6-Speed AT</td>
                    <td className="py-3 px-4 text-gray-700">5MT / 6-Speed AT</td>
                    <td className="py-3 px-4 text-gray-700 bg-blue-50/5">e-CVT Automatic</td>
                    <td className="py-3 px-4 text-gray-700 bg-blue-50/5">e-CVT Automatic</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-500 font-medium">Airbags Count</td>
                    <td className="py-3 px-4 text-gray-700">2 (Dual Front)</td>
                    <td className="py-3 px-4 text-gray-700">2 (Dual Front)</td>
                    <td className="py-3 px-4 text-gray-700">6 (Front, Side & Curtain)</td>
                    <td className="py-3 px-4 text-gray-700">6 (Front, Side & Curtain)</td>
                    <td className="py-3 px-4 text-gray-700 bg-blue-50/5">6 (Front, Side & Curtain)</td>
                    <td className="py-3 px-4 text-gray-700 bg-blue-50/5">6 (Front, Side & Curtain)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-500 font-medium">SmartPlay Screen</td>
                    <td className="py-3 px-4 text-gray-700">None (Provision Only)</td>
                    <td className="py-3 px-4 text-gray-700">7-inch (SmartPlay Pro)</td>
                    <td className="py-3 px-4 text-gray-700">9-inch (SmartPlay Pro+)</td>
                    <td className="py-3 px-4 text-gray-700">9-inch (SmartPlay Pro+)</td>
                    <td className="py-3 px-4 text-gray-700 bg-blue-50/5">9-inch (SmartPlay Pro+)</td>
                    <td className="py-3 px-4 text-gray-700 bg-blue-50/5">9-inch (SmartPlay Pro+)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-500 font-medium">Sunroof presence</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-green-600 font-bold">Panoramic Sunroof</td>
                    <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/5">Panoramic Sunroof</td>
                    <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/5">Panoramic Sunroof</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-500 font-medium">360 View Camera</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-green-600 font-bold">Yes (360 Camera)</td>
                    <td className="py-3 px-4 text-gray-700 bg-blue-50/5">No (Reverse Camera)</td>
                    <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/5">Yes (360 Camera)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-500 font-medium">Head-Up Display (HUD)</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/5">Yes (HUD)</td>
                    <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/5">Yes (HUD)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-500 font-medium">Ventilated Seats</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-gray-700 bg-blue-50/5">No</td>
                    <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/5">Yes (Cooled seats)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-500 font-medium">Wireless Charger</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-gray-700">No</td>
                    <td className="py-3 px-4 text-green-600 font-bold">Yes</td>
                    <td className="py-3 px-4 text-green-600 font-bold">Yes</td>
                    <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/5">Yes</td>
                    <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/5">Yes</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-500 font-medium">Headlamp Type</td>
                    <td className="py-3 px-4 text-gray-700">Bi-Halogen Projector</td>
                    <td className="py-3 px-4 text-gray-700">Bi-Halogen Projector</td>
                    <td className="py-3 px-4 text-green-600 font-bold">LED Projector</td>
                    <td className="py-3 px-4 text-green-600 font-bold">LED Projector</td>
                    <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/5">LED Projector</td>
                    <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/5">LED Projector</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-500 font-medium">Wheels Specifications</td>
                    <td className="py-3 px-4 text-gray-700">17" Steel with Cover</td>
                    <td className="py-3 px-4 text-gray-700">17" Steel with Cover</td>
                    <td className="py-3 px-4 text-green-600 font-bold">17" Machined Alloys</td>
                    <td className="py-3 px-4 text-green-600 font-bold">17" Machined Alloys</td>
                    <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/5">17" Machined Alloys</td>
                    <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/5">17" Machined Alloys</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
