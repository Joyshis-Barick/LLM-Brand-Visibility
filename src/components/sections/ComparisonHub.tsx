'use client';

import { useState } from 'react';
import { competitors, grandVitaraComparisonData } from '@/data/comparisons';

interface ComparisonData {
  name: string;
  summary: string;
  gvStrengths: string[];
  rivalStrengths: string[];
  verdict: string;
  specs: {
    price: string;
    mileage: string;
    engine: string;
    power: string;
    torque: string;
    groundClearance: string;
    bootSpace: string;
    fuelTank: string;
    transmission: string;
    airbags: string;
    adas: string;
    awd: string;
    hybrid: string;
    warranty: string;
  };
}

const detailedComparisons: Record<string, ComparisonData> = {
  'Hyundai Creta': {
    name: 'Hyundai Creta',
    summary: 'The comparison between the Maruti Suzuki Grand Vitara and the Hyundai Creta represents the ultimate battle in the Indian mid-size SUV segment. While the Grand Vitara leverages its advanced Suzuki-Toyota global alliance technology to deliver a class-leading strong hybrid system and off-road capable AllGrip AWD, the Hyundai Creta focuses heavily on premium tech features, high-performance engines, and a complete suite of Level 2 ADAS active safety. The Grand Vitara is built for maximum city fuel economy and rough terrain agility, whereas the Creta serves as a tech-focused premium family cruiser with larger storage options. In terms of dimensions, both share a similar footprint, but the Creta offers more interior rear-seat space and a significantly larger boot space of 433 Litres compared to the Grand Vitara\'s 373 Litres (which shrinks to 255 Litres in the Strong Hybrid variant to house the battery pack).',
    gvStrengths: [
      'Exceptional strong hybrid fuel efficiency of 27.97 kmpl (certified by ARAI)',
      'Suzuki AllGrip Select AWD system for off-road traction and terrain control',
      'Lower maintenance cost estimate (~Rs. 25,000 total for 5 years)',
      'Toyota-derived hybrid architecture with a robust 8 years/1,60,000 km battery warranty',
      'Option for factory-fitted CNG for economical daily city running'
    ],
    rivalStrengths: [
      'Level 2 ADAS safety suite featuring forward collision warning, lane assist, and adaptive cruise control',
      'Refined and torque-rich 1.5L CRDi Diesel engine option for long-range highway cruising',
      'Powerful 1.5L Turbo Petrol engine option producing a punchy 160 PS of power',
      'Larger luggage compartment offering 433 Litres of cargo space across all variants'
    ],
    verdict: 'Choose the Maruti Suzuki Grand Vitara if your priority is city fuel economy, low long-term running and maintenance costs, or if you need the security of all-weather AWD traction. Choose the Hyundai Creta if you are looking for advanced active safety (ADAS), want a refined diesel highway tourer, or prioritize cabin tech and large cargo capacity.',
    specs: {
      price: '₹10.79–20.50 Lakh',
      mileage: '17.4–21.8 kmpl',
      engine: '1.5L Petrol / 1.5L Turbo Petrol / 1.5L Diesel',
      power: '115 PS (NA & Diesel) / 160 PS (Turbo)',
      torque: '144 Nm (NA) / 250 Nm (Diesel) / 253 Nm (Turbo)',
      groundClearance: '190 mm',
      bootSpace: '433 Litres',
      fuelTank: '50 Litres',
      transmission: '6MT / IVT / 7DCT / 6AT',
      airbags: '6 Airbags (Standard across all variants)',
      adas: 'Yes (Level 2 Active Safety)',
      awd: 'No (Front-Wheel Drive Only)',
      hybrid: 'No (Mild standard idle stop only)',
      warranty: '3 Years / Unlimited km'
    }
  },
  'Kia Seltos': {
    name: 'Kia Seltos',
    summary: 'The Maruti Suzuki Grand Vitara and the Kia Seltos appeal to two distinct buyer profiles in the mid-size C-SUV segment. The Seltos is designed to turn heads with its bold styling, premium dual-pane screen setup, sporty interior details, and dynamic performance engine lineup. On the other hand, the Grand Vitara emphasizes long-term value, excellent ride comfort, and exceptional fuel economy via its petrol-electric strong hybrid powertrain. Dimensions-wise, the Seltos is slightly longer and wider, offering a more planted feel on curves, but the Grand Vitara boasts superior ground clearance at 210 mm compared to Seltos\'s 190 mm. The Grand Vitara excels as a comfortable, practical daily commuter, while the Seltos represents a more premium, safety-validated highway machine with its 5-star BNCAP safety rating.',
    gvStrengths: [
      'Top-tier fuel efficiency reaching up to 27.97 kmpl under Strong Hybrid system',
      'Higher ground clearance of 210 mm vs Seltos\'s 190 mm to clear bad potholes',
      'AllGrip AWD option for sand, snow, and lock-mode traction control',
      'Very low maintenance costs backed by NEXA dealership service density',
      'Comfort-tuned suspension layout that absorbs road joints smoothly'
    ],
    rivalStrengths: [
      '5-Star safety crash test rating validated by BNCAP',
      'Premium dual 10.25-inch panoramic screens with detailed graphics',
      'Level 2 ADAS suite and blind-view monitors for highway safety',
      'Strong highway performance with the 1.5L turbo petrol engine'
    ],
    verdict: 'The Kia Seltos is the ideal pick for buyers looking for modern styling, high safety ratings, and sporty performance. The Grand Vitara is the sensible choice for city commuters seeking low running costs, reliable long-term durability, and comfortable daily urban driving.',
    specs: {
      price: '₹10.99–20.00 Lakh',
      mileage: '17.0–20.8 kmpl',
      engine: '1.5L Petrol / 1.5L Turbo Petrol / 1.5L Diesel',
      power: '115 PS (NA & Diesel) / 160 PS (Turbo)',
      torque: '144 Nm (NA) / 250 Nm (Diesel) / 253 Nm (Turbo)',
      groundClearance: '190 mm',
      bootSpace: '433–447 Litres',
      fuelTank: '50 Litres',
      transmission: '6MT / IVT / 6iMT / 7DCT / 6AT',
      airbags: '6 Airbags (Standard across all variants)',
      adas: 'Yes (Level 2 Active Safety)',
      awd: 'No (Front-Wheel Drive Only)',
      hybrid: 'No (Mild standard idle stop only)',
      warranty: '3 Years / Unlimited km'
    }
  },
  'Honda Elevate': {
    name: 'Honda Elevate',
    summary: 'The Maruti Suzuki Grand Vitara and the Honda Elevate represent two very different philosophies of automotive engineering. The Honda Elevate is a simple, robust, naturally aspirated petrol SUV that relies on a single 1.5-litre i-VTEC engine to deliver linear, reliable performance, paired with a segment-best ground clearance of 220 mm and a class-leading boot capacity of 458 Litres. The Grand Vitara is a modern, high-efficiency hybrid machine that offers multiple drivetrain options including S-CNG, Mild Hybrid with AWD, and Strong Hybrid, catering to high-mileage drivers who want to minimize fuel expenses. The Elevate excels at simplistic cabin comfort and cargo space, while the Grand Vitara is a technical showcase of high efficiency and multi-terrain capabilities.',
    gvStrengths: [
      'Unrivaled strong hybrid fuel economy (27.97 kmpl vs Elevate\'s 16.92 kmpl)',
      'Available AllGrip AWD for light off-roading',
      'Silent EV-mode startup and city crawling using the electric motor',
      'Multiple fuel options including S-CNG for low-cost running',
      'Sleek double-sliding panoramic sunroof'
    ],
    rivalStrengths: [
      'Class-leading boot space of 458 Litres compared to Grand Vitara\'s 373L/255L',
      'Highest ground clearance in the segment at 220 mm',
      'Honda Sensing ADAS package (adaptive cruise, collision mitigation)',
      'Simplistic and reliable mechanical layout with low repair complexity'
    ],
    verdict: 'The Honda Elevate is the best choice for practical buyers who want a spacious, high-clearance SUV and prefer mechanical simplicity. The Grand Vitara is far superior for high-mileage commuters where fuel economy is the primary concern.',
    specs: {
      price: '₹11.60–16.67 Lakh',
      mileage: '15.31–16.92 kmpl',
      engine: '1.5L i-VTEC DOHC Petrol',
      power: '121 PS @ 6,600 rpm',
      torque: '145 Nm @ 4,300 rpm',
      groundClearance: '220 mm',
      bootSpace: '458 Litres',
      fuelTank: '40 Litres',
      transmission: '6MT / CVT',
      airbags: '6 Airbags (Standard on top trims, dual standard on base)',
      adas: 'Yes (Honda Sensing ADAS)',
      awd: 'No (Front-Wheel Drive Only)',
      hybrid: 'No (Standard Petrol Engine)',
      warranty: '3 Years / Unlimited km'
    }
  },
  'Toyota Urban Cruiser Hyryder': {
    name: 'Toyota Urban Cruiser Hyryder',
    summary: 'The comparison between the Maruti Suzuki Grand Vitara and the Toyota Urban Cruiser Hyryder is a sibling rivalry, as both vehicles were co-developed under the global alliance between Toyota and Suzuki. They are manufactured on the same assembly line and share the identical Global TECT platform, powertrain options, safety kits, and dimensions. The only variations are cosmetic, including distinct front grille layouts, headlights, tail-lamp structures, interior cabin color patterns, and warranty packages.',
    gvStrengths: [
      'More extensive Maruti Suzuki service network across semi-urban and rural areas',
      'Premium NEXA dealership network buying experience',
      'Slightly lower replacement part prices and high service availability',
      'AllGrip AWD variant offers a sportier front grille treatment'
    ],
    rivalStrengths: [
      'Toyota brand badge appeal and legacy hybrid reputation',
      'Unique dual-tone premium interior options',
      'dealership specific warranty offers and Toyota service touchpoints'
    ],
    verdict: 'Since both SUVs are mechanically identical and deliver the same mileage and performance, your choice should depend on visual styling preferences, immediate dealership waiting periods, and discount offers.',
    specs: {
      price: '₹10.99–19.99 Lakh',
      mileage: '20.58–27.97 kmpl',
      engine: '1.5L Mild Hybrid / 1.5L Strong Hybrid / 1.5L CNG',
      power: '103 PS (Mild) / 115.56 PS (Strong)',
      torque: '136.8 Nm (Mild) / 122 Nm + 141 Nm (Strong)',
      groundClearance: '210 mm',
      bootSpace: '373 Litres (255L Hybrid)',
      fuelTank: '45 Litres',
      transmission: '5MT / 6AT / e-CVT',
      airbags: '6 Airbags (Zeta & Above, Dual on entry models)',
      adas: 'No (Not offered on either car)',
      awd: 'No (Active line only, AWD restricted to Grand Vitara)',
      hybrid: 'Yes (Strong & Mild Hybrid Options)',
      warranty: '3 Years / 1,00,000 km'
    }
  },
  'Volkswagen Taigun': {
    name: 'Volkswagen Taigun',
    summary: 'The Maruti Suzuki Grand Vitara and the Volkswagen Taigun represent the classic choice between fuel efficiency and driving pleasure. The Volkswagen Taigun is an enthusiast\'s dream, featuring German engineering, a robust 5-star GNCAP safety rating, and punchy TSI turbocharged petrol engines that deliver outstanding high-speed stability and handling dynamics. The Grand Vitara is designed as a comfortable, highly economical cruiser, trading top-end acceleration for lower running costs, softer suspension damping, and multiple alternative fuel choices.',
    gvStrengths: [
      'Vastly superior city and highway mileage (27.97 kmpl strong hybrid)',
      'Comfort-oriented, softer suspension that glides over potholes',
      'Lower annual maintenance costs and massive spare parts network',
      'AWD variant (AllGrip) for off-road traction control'
    ],
    rivalStrengths: [
      '5-Star Global NCAP crash safety rating with heavy-gauge steel build',
      'Punchy turbo-charged TSI engine delivering 150 PS of sporty power',
      'Very direct, communicative steering and handling on winding roads',
      'Higher standard warranty of 4 Years / 1,00,000 km'
    ],
    verdict: 'Choose the Volkswagen Taigun if you love driving, value high-speed confidence, and want solid crash safety validation. Choose the Grand Vitara if you want a reliable, soft-riding daily commuter with low fuel bills.',
    specs: {
      price: '₹11.00–19.30 Lakh',
      mileage: '17.8–19.98 kmpl',
      engine: '1.0L TSI / 1.5L TSI Turbo Petrol',
      power: '115 PS (1.0L) / 150 PS (1.5L)',
      torque: '178 Nm (1.0L) / 250 Nm (1.5L)',
      groundClearance: '188 mm',
      bootSpace: '385 Litres',
      fuelTank: '50 Litres',
      transmission: '6MT / 6AT / 7DSG',
      airbags: '6 Airbags (Standard across high trims)',
      adas: 'No (Not offered on Taigun)',
      awd: 'No (Front-Wheel Drive Only)',
      hybrid: 'No (Mild standard idle stop only)',
      warranty: '4 Years / 1,00,000 km'
    }
  },
  'Skoda Kushaq': {
    name: 'Skoda Kushaq',
    summary: 'The Maruti Suzuki Grand Vitara and the Skoda Kushaq are two distinct approaches to the premium mid-size SUV segment. The Skoda Kushaq, built on the MQB-A0-IN platform, focuses on robust European build quality, a 5-star GNCAP safety rating, and sporty handling dynamics powered by high-torque TSI turbo engines. The Grand Vitara focuses on cost-effectiveness, offering multiple powertrains, low maintenance costs, and class-leading mileage via its Toyota-sourced strong hybrid system.',
    gvStrengths: [
      'Class-leading fuel economy (up to 27.97 kmpl vs Kushaq\'s 19.76 kmpl)',
      'Softer ride quality over rough urban surfaces and speed bumps',
      'AllGrip AWD option for snow and sand terrain capability',
      'Much lower cost of ownership and parts availability'
    ],
    rivalStrengths: [
      '5-Star crash safety rating from Global NCAP',
      'Solid, premium European cabin build quality and high stability',
      'Punchy mid-range acceleration using 1.0L and 1.5L TSI engines'
    ],
    verdict: 'Choose the Skoda Kushaq if you prioritize safety, solid build quality, and engaging driving dynamics. Choose the Grand Vitara if you want a practical, highly efficient daily vehicle that is cheap to run and maintain.',
    specs: {
      price: '₹10.89–18.79 Lakh',
      mileage: '17.8–19.76 kmpl',
      engine: '1.0L TSI / 1.5L TSI Turbo Petrol',
      power: '115 PS (1.0L) / 150 PS (1.5L)',
      torque: '178 Nm (1.0L) / 250 Nm (1.5L)',
      groundClearance: '188 mm',
      bootSpace: '385 Litres',
      fuelTank: '50 Litres',
      transmission: '6MT / 6AT / 7DSG',
      airbags: '6 Airbags (Standard across high trims)',
      adas: 'No (Not offered on Kushaq)',
      awd: 'No (Front-Wheel Drive Only)',
      hybrid: 'No (Mild standard idle stop only)',
      warranty: '4 Years / 1,00,000 km'
    }
  }
};

export default function ComparisonHub() {
  const [selectedCompetitor, setSelectedCompetitor] = useState('Hyundai Creta');

  const handleCompetitorChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCompetitor(e.target.value);
  };

  return (
    <section className="section-container bg-surface-alt/40 border-y border-gray-100 rounded-3xl my-10" id="comparisons">
      <div className="text-center md:text-left mb-8">
        <h2 className="section-title">Grand Vitara vs Competitors</h2>
        <p className="section-subtitle">
          Compare specifications, prices, dimensions, and certified mileage of Maruti Suzuki Grand Vitara side-by-side with segment rivals.
        </p>
      </div>

      {/* Dynamic Selector Dropdown */}
      <div className="max-w-md mx-auto md:mx-0 mb-10">
        <label htmlFor="competitor-select" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
          Select Rival SUV for Comparison:
        </label>
        <div className="relative">
          <select
            id="competitor-select"
            value={selectedCompetitor}
            onChange={handleCompetitorChange}
            className="w-full bg-white border border-gray-200 text-gray-800 text-sm font-bold px-4 py-3 rounded-xl shadow-sm appearance-none outline-none focus:border-blue-500 transition-colors cursor-pointer"
          >
            {Object.keys(detailedComparisons).map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Comparison Blocks - All exist in DOM for SEO/LLM crawlability */}
      <div className="space-y-6">
        {Object.values(detailedComparisons).map((rival) => {
          const isVisible = selectedCompetitor === rival.name;
          return (
            <div
              key={rival.name}
              className={`transition-opacity duration-300 ${isVisible ? 'block opacity-100' : 'hidden md:hidden'}`}
              style={!isVisible ? { display: 'none' } : {}}
            >
              {/* H2 Heading */}
              <h2 className="text-xl sm:text-2xl font-extrabold text-primary mb-4 pb-2 border-b border-gray-150">
                Grand Vitara vs {rival.name}
              </h2>

              {/* Executive Summary */}
              <div className="bg-white rounded-2xl p-6 border border-gray-150 shadow-sm mb-8">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Executive Summary</h3>
                <p className="text-sm sm:text-base text-gray-650 leading-relaxed">
                  {rival.summary}
                </p>
              </div>

              {/* Grid of Spec Table + Strengths */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
                
                {/* Detailed Comparison Table (14 rows) */}
                <div className="lg:col-span-8 overflow-hidden rounded-2xl border border-gray-150 bg-white">
                  <div className="p-4 bg-gray-50 border-b border-gray-150">
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Detailed Specifications Comparison</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="spec-table border-none w-full text-left">
                      <thead>
                        <tr className="bg-gray-100/50">
                          <th className="py-2.5 px-4 font-bold text-gray-500 text-xs uppercase">Key Parameter</th>
                          <th className="py-2.5 px-4 font-bold text-blue-900 bg-blue-50/50 text-xs uppercase">Grand Vitara</th>
                          <th className="py-2.5 px-4 font-bold text-gray-900 text-xs uppercase">{rival.name}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">Ex-Showroom Price</td>
                          <td className="py-3 px-4 text-blue-900 font-bold bg-blue-50/10">{grandVitaraComparisonData.priceRange}</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.price}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">Best Mileage (ARAI)</td>
                          <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/10">{grandVitaraComparisonData.bestMileage}</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.mileage}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">Fuel & Engine Options</td>
                          <td className="py-3 px-4 text-gray-850 font-bold bg-blue-50/10">{grandVitaraComparisonData.engineOptions}</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.engine}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">Maximum Power output</td>
                          <td className="py-3 px-4 text-gray-850 font-bold bg-blue-50/10">{grandVitaraComparisonData.maxPower}</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.power}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">Maximum Torque output</td>
                          <td className="py-3 px-4 text-gray-850 font-bold bg-blue-50/10">136.8 Nm (Mild) / 122 Nm + 141 Nm (Strong)</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.torque}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">Ground Clearance</td>
                          <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/10">{grandVitaraComparisonData.groundClearance}</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.groundClearance}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">Boot Space Capacity</td>
                          <td className="py-3 px-4 text-gray-850 font-bold bg-blue-50/10">{grandVitaraComparisonData.bootSpace} (255L Hybrid)</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.bootSpace}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">Fuel Tank Capacity</td>
                          <td className="py-3 px-4 text-gray-850 font-bold bg-blue-50/10">45 Litres</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.fuelTank}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">Transmissions</td>
                          <td className="py-3 px-4 text-gray-850 font-bold bg-blue-50/10">{grandVitaraComparisonData.transmissions}</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.transmission}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">Standard Airbags</td>
                          <td className="py-3 px-4 text-gray-850 font-bold bg-blue-50/10">{grandVitaraComparisonData.airbags}</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.airbags}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">ADAS Safety Suite</td>
                          <td className="py-3 px-4 text-gray-850 font-bold bg-blue-50/10">No</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.adas}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">All-Wheel Drive (AWD)</td>
                          <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/10">Yes (AllGrip Select)</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.awd}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">Hybrid Availability</td>
                          <td className="py-3 px-4 text-green-600 font-bold bg-blue-50/10">Yes (Mild & Strong Hybrid)</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.hybrid}</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-gray-500 font-medium">Standard Warranty</td>
                          <td className="py-3 px-4 text-gray-850 font-bold bg-blue-50/10">3 Years / 1,00,000 km</td>
                          <td className="py-3 px-4 text-gray-800 font-medium">{rival.specs.warranty}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Why Choose Column */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Strengths Section - Why Choose Grand Vitara */}
                  <div className="bg-green-50/40 border border-green-100 rounded-2xl p-5">
                    <h4 className="text-xs font-bold text-green-800 uppercase tracking-wider mb-3">
                      Why Choose Grand Vitara?
                    </h4>
                    <ul className="space-y-2.5 text-xs text-gray-700">
                      {rival.gvStrengths.map((str, idx) => (
                        <li key={idx} className="flex gap-2 items-start">
                          <span className="text-green-600 font-bold shrink-0">✓</span>
                          <span>{str}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Competitor Strengths Section */}
                  <div className="bg-blue-50/40 border border-blue-100 rounded-2xl p-5">
                    <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-3">
                      Why Choose {rival.name}?
                    </h4>
                    <ul className="space-y-2.5 text-xs text-gray-700">
                      {rival.rivalStrengths.map((str, idx) => (
                        <li key={idx} className="flex gap-2 items-start">
                          <span className="text-blue-600 font-bold shrink-0">✓</span>
                          <span>{str}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>

              {/* Verdict Section */}
              <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-2xl p-6 shadow-md">
                <h3 className="text-xs font-bold text-blue-300 uppercase tracking-wider mb-2">Final Verdict</h3>
                <p className="text-sm sm:text-base leading-relaxed text-blue-100">
                  {rival.verdict}
                </p>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}
