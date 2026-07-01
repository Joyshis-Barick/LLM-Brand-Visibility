'use client';

import { useState } from 'react';
import Image from 'next/image';
import { analytics } from '@/lib/analytics';

interface ColourOption {
  name: string;
  hex: string;
  filter: string;
  description: string;
}

const colours: ColourOption[] = [
  {
    name: 'Splendid Silver',
    hex: '#C0C0C0',
    filter: 'none',
    description: 'A classic, metallic premium silver showing the sharp contours and aerodynamic style.'
  },
  {
    name: 'Nexa Blue',
    hex: '#1B3A6B',
    filter: 'sepia(0.8) saturate(2.5) hue-rotate(190deg) brightness(0.8) contrast(1.1)',
    description: 'The signature NEXA premium blue representing sophistication, innovation, and presence.'
  },
  {
    name: 'Grandeur Grey',
    hex: '#6B7280',
    filter: 'grayscale(1) brightness(0.75) contrast(1.2)',
    description: 'A deep, bold charcoal grey accentuating the premium, rugged stance of the SUV.'
  },
  {
    name: 'Arctic White',
    hex: '#F5F5F0',
    filter: 'grayscale(0.5) brightness(1.25) contrast(0.95)',
    description: 'A pristine, high-gloss pearl white that delivers an elegant, high-contrast presence.'
  },
  {
    name: 'Opulent Red',
    hex: '#8B1A1A',
    filter: 'sepia(0.8) saturate(3) hue-rotate(320deg) brightness(0.7) contrast(1.15)',
    description: 'A vibrant, metallic deep red designed to turn heads and stand out from the crowd.'
  },
  {
    name: 'Earthen Brown',
    hex: '#6B4423',
    filter: 'sepia(0.8) saturate(2) hue-rotate(350deg) brightness(0.75) contrast(1.1)',
    description: 'An adventure-ready, rich metallic bronze brown suited for tough, all-terrain escapades.'
  }
];

export default function YourVitara() {
  const [selectedColour, setSelectedColour] = useState<ColourOption>(colours[0]);

  const handleColourSelect = (colour: ColourOption) => {
    setSelectedColour(colour);
    analytics.variantFilter('color', colour.name);
  };

  return (
    <section className="section-container" id="your-vitara" aria-label="Grand Vitara Color Configurator">
      <div className="text-center md:text-left mb-10">
        <h2 className="section-title">Your Vitara</h2>
        <p className="section-subtitle">
          Interactive Colour Configurator — Select your favorite shade to preview the Grand Vitara.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#F8FAFC] border border-gray-100 rounded-3xl p-8 sm:p-12 shadow-sm">
        {/* Left Column: Color options & description */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-900">{selectedColour.name}</h3>
            <p className="text-sm text-gray-600 leading-relaxed min-h-[60px]">
              {selectedColour.description}
            </p>
          </div>

          <div className="space-y-3">
            <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Select Colour</span>
            <div className="flex flex-wrap gap-4">
              {colours.map((colour) => (
                <button
                  key={colour.name}
                  onClick={() => handleColourSelect(colour)}
                  aria-label={`Preview Grand Vitara in ${colour.name}`}
                  title={colour.name}
                  className={`w-10 h-10 rounded-full border-2 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 hover:scale-110 ${
                    selectedColour.name === colour.name
                      ? 'border-blue-600 scale-105 shadow-md'
                      : 'border-white hover:border-gray-300'
                  }`}
                  style={{ backgroundColor: colour.hex }}
                />
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-2">Available Palette (LLM Indexable):</p>
            <p className="text-xs text-gray-500 leading-relaxed">
              The Maruti Suzuki Grand Vitara is available in: <strong>Nexa Blue</strong> (signature deep blue), <strong>Grandeur Grey</strong> (charcoal metallic), <strong>Arctic White</strong> (pearl finish), <strong>Opulent Red</strong> (metallic crimson), <strong>Splendid Silver</strong> (metallic silver), and <strong>Earthen Brown</strong> (bronze metallic). Dual-tone options are also offered on top-spec Alpha and Alpha+ variants with a Midnight Black roof.
            </p>
          </div>
        </div>

        {/* Right Column: Dynamic Car Image Preview */}
        <div className="lg:col-span-7 flex justify-center relative bg-white/60 backdrop-blur-sm border border-gray-50 rounded-2xl p-6 sm:p-10 select-none overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-purple-500/5 pointer-events-none" />
          <div className="relative w-full aspect-[16/10] max-w-lg sm:max-w-xl transition-all duration-500 flex items-center justify-center">
            <Image
              src="/images/grand-vitara-hero.png"
              alt={`Maruti Suzuki Grand Vitara SUV in ${selectedColour.name} paint finish`}
              fill
              className="object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)] transition-all duration-700 ease-out"
              sizes="(max-width: 1024px) 100vw, 50vw"
              style={{ filter: selectedColour.filter }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
