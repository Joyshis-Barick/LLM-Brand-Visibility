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
  'Maruti Suzuki Fronx': {
    name: 'Maruti Suzuki Fronx',
    summary: 'The Maruti Suzuki Fronx is a premium compact coupé crossover that shares NEXA floor space with the Grand Vitara. While the Grand Vitara is a larger C-segment SUV offering class-leading strong hybrid powertrains and off-road capable AllGrip AWD, the Fronx caters to buyers looking for a more compact, styling-focused, and highly agile city runabout. The Fronx offers a punchy 1.0-litre BoosterJet turbo petrol engine option, making it very engaging to drive, and shares the 1.2-litre naturally aspirated engine for budget buyers. Dimensions-wise, the Fronx fits under the 4-meter tax bracket, which makes it easier to park in tight spots and results in a lower entry price.',
    gvStrengths: [
      'Larger overall size, cabin width, and rear legroom (C-segment SUV vs sub-4m crossover)',
      'Intelligent strong hybrid powertrain offering an exceptional 27.97 kmpl mileage',
      'Suzuki AllGrip Select AWD system for snow, mud, and sand traction control',
      'More premium cabin features including panoramic sunroof and ventilated front seats',
      'Larger boot capacity (373L vs Fronx\'s 308L)'
    ],
    rivalStrengths: [
      'Very compact dimensions under 4 meters, making it highly agile in heavy traffic',
      'Punchy 1.0L BoosterJet turbo petrol engine option delivering 147.6 Nm torque',
      'Significantly lower starting price, making it highly accessible for budget buyers',
      'Quirky and aggressive coupé SUV styling highlights'
    ],
    verdict: 'Choose the Maruti Suzuki Fronx if you want a stylish, compact, and affordable city crossover that is easy to drive and pocket-friendly. Choose the Grand Vitara if you need a larger family SUV, want maximum strong hybrid fuel efficiency, or require occasional AWD capabilities.',
    specs: {
      price: '₹7.51–13.04 Lakh',
      mileage: '20.01–22.89 kmpl',
      engine: '1.2L Petrol / 1.0L Turbo Petrol / 1.2L CNG',
      power: '89.73 PS (1.2L) / 100 PS (Turbo)',
      torque: '113 Nm (1.2L) / 147.6 Nm (Turbo)',
      groundClearance: '190 mm',
      bootSpace: '308 Litres',
      fuelTank: '37 Litres',
      transmission: '5MT / 5AMT / 6AT',
      airbags: '6 Airbags (Zeta & Alpha, dual standard on base)',
      adas: 'No',
      awd: 'No (Front-Wheel Drive Only)',
      hybrid: 'No (Mild smart hybrid setup only)',
      warranty: '2 Years / 40,000 km'
    }
  },
  'Maruti Suzuki Baleno': {
    name: 'Maruti Suzuki Baleno',
    summary: 'The Maruti Suzuki Baleno is NEXA\'s bestselling premium hatchback and serves as the baseline platform sibling to several premium models. Comparing it with the Grand Vitara highlights the choice between a classic premium hatchback and a flagship C-segment SUV. The Baleno focuses heavily on urban practicality, packing high cabin space, excellent fuel economy, and advanced features like a head-up display and 360-degree camera at an affordable price point. The Grand Vitara sits higher in the hierarchy, offering a much more commanding road stance, higher ground clearance (210 mm vs 170 mm), and advanced drivetrains including AllGrip AWD and a full strong hybrid system.',
    gvStrengths: [
      'Commanding SUV seating position with high visibility and 210 mm ground clearance',
      'Strong hybrid system delivering 27.97 kmpl city fuel efficiency',
      'Advanced AllGrip Select AWD system for off-road and all-weather capability',
      'Sleek double-sliding panoramic sunroof and premium seat ventilation',
      'Higher safety rating potential and larger crash structure footprint'
    ],
    rivalStrengths: [
      'Extremely affordable pricing with low upfront cost',
      'Lightweight body resulting in highly responsive city performance from the 1.2L engine',
      'Very high fuel economy of up to 22.94 kmpl (Petrol) and 30.61 km/kg (CNG)',
      'Spacious hatchback layout with comfortable rear seating for city commutes'
    ],
    verdict: 'Choose the Baleno if you want a premium, high-tech hatchback for city commuting on a budget. Choose the Grand Vitara if you want a rugged C-segment SUV with high road presence, superior ground clearance, and hybrid technology.',
    specs: {
      price: '₹6.66–9.88 Lakh',
      mileage: '22.35–22.94 kmpl',
      engine: '1.2L Petrol / 1.2L CNG',
      power: '89.73 PS @ 6,000 rpm',
      torque: '113 Nm @ 4,400 rpm',
      groundClearance: '170 mm',
      bootSpace: '318 Litres',
      fuelTank: '37 Litres',
      transmission: '5MT / 5AMT',
      airbags: '6 Airbags (Zeta & Alpha, dual standard on base)',
      adas: 'No',
      awd: 'No',
      hybrid: 'No (Standard smart hybrid idle stop)',
      warranty: '2 Years / 40,000 km'
    }
  },
  'Maruti Suzuki Jimny': {
    name: 'Maruti Suzuki Jimny',
    summary: 'The Maruti Suzuki Jimny and the Grand Vitara represent NEXA\'s two distinct approaches to multi-terrain utility. While the Grand Vitara is a refined, comfortable, and highly efficient mid-size family SUV suited for city commutes and long highway runs (using a monocoque chassis and optional AllGrip Select AWD), the Jimny is a dedicated lifestyle off-roader. The Jimny uses a heavy-duty ladder-frame chassis, 3-link rigid axle suspension with coil springs, and Suzuki\'s AllGrip Pro 4x4 system with a low-range transfer gear case, making it built to conquer extreme rock crawling and forest trails.',
    gvStrengths: [
      'Vastly superior family passenger space and cabin refinement',
      'Unmatched strong hybrid efficiency (27.97 kmpl vs Jimny\'s 16.94 kmpl)',
      'Much larger luggage boot space (373 Litres vs Jimny\'s 208 Litres)',
      'Highly refined highway cruising behavior with modern monocoque suspension',
      'Premium creature comforts like panoramic sunroof, HUD, and ventilated seats'
    ],
    rivalStrengths: [
      'Heavy-duty AllGrip Pro 4x4 system featuring low-range transfer gears (2H, 4H, 4L)',
      'Rugged body-on-frame (ladder frame) chassis built for extreme torture trails',
      'Excellent off-road parameters: 36-degree approach, 24-degree ramp breakover, and 50-degree departure angles',
      'Quirky, retro-classic lifestyle design with high customization potential'
    ],
    verdict: 'Choose the Jimny if you are an adventure seeker looking for a dedicated off-road vehicle capable of scaling extreme terrain. Choose the Grand Vitara if you want a comfortable, high-efficiency daily family SUV that can handle rough roads and occasional mild trails.',
    specs: {
      price: '₹12.74–14.79 Lakh',
      mileage: '16.39–16.94 kmpl',
      engine: '1.5L K15B Petrol',
      power: '104.8 PS @ 6,000 rpm',
      torque: '134.2 Nm @ 4,000 rpm',
      groundClearance: '210 mm',
      bootSpace: '208 Litres',
      fuelTank: '40 Litres',
      transmission: '5MT / 4AT',
      airbags: '6 Airbags (Standard across all variants)',
      adas: 'No',
      awd: 'Yes (AllGrip Pro 4x4 with low-range transfer case)',
      hybrid: 'No',
      warranty: '2 Years / 40,000 km'
    }
  },
  'Maruti Suzuki XL6': {
    name: 'Maruti Suzuki XL6',
    summary: 'The Maruti Suzuki XL6 and the Grand Vitara serve as NEXA\'s premium family utility models. The XL6 is a 3-row, 6-seater premium multi-purpose vehicle (MPV) designed around passenger spacing and utility, featuring individual second-row captain seats with recline and armrests. The Grand Vitara is a 2-row, 5-seater mid-size SUV focusing on styling, high ground clearance, and advanced drivetrains. Both models share the K15C 1.5-litre Smart Hybrid petrol engine configuration, but the Grand Vitara offers the superior strong hybrid powertrain and AllGrip AWD.',
    gvStrengths: [
      'Modern, muscular SUV road presence and high seating position',
      'Intelligent strong hybrid engine option with class-leading 27.97 kmpl mileage',
      'Suzuki AllGrip Select AWD system for sandy and slippery road conditions',
      'Higher unladen ground clearance (210 mm vs XL6\'s 180 mm)',
      'Premium C-SUV features such as panoramic sunroof and wireless charger'
    ],
    rivalStrengths: [
      'Three-row seating layout with a total carrying capacity of 6 passengers',
      'Second-row captain seats offering executive comfort with armrests',
      'Easy entry and exit for elderly passengers due to MPV design',
      'Massive boot space up to 550 Litres when the third row is folded flat'
    ],
    verdict: 'Choose the NEXA XL6 if you have a family of 6, prioritize captain-seat comfort, and need 3-row passenger space. Choose the Grand Vitara if you prefer SUV styling, require maximum fuel efficiency, or want off-road AWD capabilities.',
    specs: {
      price: '₹11.61–14.77 Lakh',
      mileage: '20.27–20.97 kmpl',
      engine: '1.5L Petrol / 1.5L CNG',
      power: '103 PS @ 6,000 rpm',
      torque: '136.8 Nm @ 4,400 rpm',
      groundClearance: '180 mm',
      bootSpace: '209-550 Litres',
      fuelTank: '45 Litres',
      transmission: '5MT / 6AT',
      airbags: '4 Airbags (Dual front + side)',
      adas: 'No',
      awd: 'No',
      hybrid: 'No (Mild smart hybrid setup only)',
      warranty: '2 Years / 40,000 km'
    }
  },
  'Maruti Suzuki Invicto': {
    name: 'Maruti Suzuki Invicto',
    summary: 'The Maruti Suzuki Invicto is NEXA\'s flagship luxury MPV, representing the absolute pinnacle of Maruti\'s product range. Comparing it with the Grand Vitara highlights the choice between a flagship C-segment SUV and a premium luxury 3-row hybrid MPV. Both vehicles utilize advanced Toyota-derived strong hybrid drivetrains, but the Invicto is a much larger, more powerful vehicle featuring a 2.0-litre strong hybrid system producing 186 PS, compared to the Grand Vitara\'s 1.5-litre hybrid producing 115.56 PS. The Invicto is built for sheer executive comfort and luxury space, while the Grand Vitara is a compact, sporty, and highly efficient daily SUV.',
    gvStrengths: [
      'Vastly more affordable pricing (Grand Vitara starts at less than half the Invicto\'s price)',
      'Available AllGrip AWD for light off-roading (Invicto is FWD only)',
      'Slightly higher fuel economy (27.97 kmpl vs Invicto\'s 23.24 kmpl)',
      'More compact size for easy driving and parking in tight urban lanes',
      'Option for factory-fitted CNG and manual transmission variants'
    ],
    rivalStrengths: [
      'Flagship space with a 7 or 8-seater 3-row cabin configuration',
      'Refined and powerful 2.0L strong hybrid system delivering a punchy 186 PS',
      'Ultra-premium luxury features: powered driver seat with memory, powered tailgate, and dual-zone AC',
      'Massive luggage boot capacity of up to 690 Litres with rear seats folded'
    ],
    verdict: 'Choose the Maruti Suzuki Invicto if you want the ultimate executive luxury, need 3-row seating for a large family, and have a premium budget. Choose the Grand Vitara if you want an efficient, agile C-SUV with AWD capabilities at a more accessible price point.',
    specs: {
      price: '₹25.21–28.92 Lakh',
      mileage: '23.24 kmpl',
      engine: '2.0L Strong Hybrid Petrol',
      power: '186 PS (Combined System Power)',
      torque: '188 Nm (Engine) / 206 Nm (Electric Motor)',
      groundClearance: '185 mm',
      bootSpace: '239-690 Litres',
      fuelTank: '52 Litres',
      transmission: 'e-CVT Automatic',
      airbags: '6 Airbags (Standard across all variants)',
      adas: 'No',
      awd: 'No (Front-Wheel Drive Only)',
      hybrid: 'Yes (Strong Hybrid system standard)',
      warranty: '2 Years / 40,000 km'
    }
  },
  'Maruti Suzuki Ignis': {
    name: 'Maruti Suzuki Ignis',
    summary: 'The Maruti Suzuki Ignis is NEXA\'s entry-level premium compact hatchback, designed specifically for tight urban spaces. Comparing the Ignis and the Grand Vitara highlights the entry and exit points of the NEXA premium range. The Ignis is a quirky, retro-styled tallboy hatchback powered by a reliable 1.2-litre K-series engine, focusing on extreme affordability, ease of parking, and high city fuel economy. The Grand Vitara represents NEXA\'s flagship SUV status, bringing C-segment size, advanced strong hybrid technology, all-wheel drive, and premium cabin equipment.',
    gvStrengths: [
      'Commanding SUV stance, higher ground clearance (210 mm vs 180 mm), and larger road presence',
      'Advanced strong hybrid powertrain delivering a certified mileage of 27.97 kmpl',
      'Full safety suite: 6 airbags, ESP, and all four disc brakes standard from mid trims',
      'Advanced features including panoramic sunroof, HUD, 360-degree camera, and ventilated seats',
      'AllGrip AWD for active multi-terrain traction control'
    ],
    rivalStrengths: [
      'Very compact urban dimensions, ideal for heavy traffic and tight lanes',
      'Extremely tight turning radius of 4.7 meters for effortless maneuvering',
      'Most affordable model in the NEXA lineup, making it a great budget city runabout',
      'Low kerb weight resulting in peppy city performance from the K12 engine'
    ],
    verdict: 'Choose the Ignis if you are on a budget and want a compact, quirky, and easy-to-park urban hatchback for heavy daily traffic. Choose the Grand Vitara if you want a premium C-segment SUV with high comfort, safety, and advanced hybrid tech.',
    specs: {
      price: '₹5.84–8.25 Lakh',
      mileage: '20.89 kmpl',
      engine: '1.2L K12M Petrol',
      power: '83 PS @ 6,000 rpm',
      torque: '113 Nm @ 4,200 rpm',
      groundClearance: '180 mm',
      bootSpace: '260 Litres',
      fuelTank: '32 Litres',
      transmission: '5MT / 5AMT',
      airbags: 'Dual Airbags (Standard)',
      adas: 'No',
      awd: 'No',
      hybrid: 'No (Standard Petrol Engine)',
      warranty: '2 Years / 40,000 km'
    }
  }
};

export default function ComparisonHub() {
  const [selectedCompetitor, setSelectedCompetitor] = useState('Maruti Suzuki Fronx');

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
          Select NEXA Car for Comparison:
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
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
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
                      Why Choose {rival.name.replace('Maruti Suzuki ', '')}?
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

            </div>
          );
        })}
      </div>
    </section>
  );
}
