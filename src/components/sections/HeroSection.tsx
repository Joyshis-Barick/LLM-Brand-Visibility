import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A1628] text-white pt-24 pb-16 lg:pt-32 lg:pb-24">
      {/* Decorative background highlights */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400">
              ⚡ Premium Midsize C-SUV
            </div>

            <p className="text-sm sm:text-base text-blue-300 font-medium italic leading-snug max-w-md">
              The SUV that does not choose between efficiency and presence.
            </p>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight">
              Maruti Suzuki Grand Vitara <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
                Specifications, Features, Mileage & Dimensions
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-gray-300 max-w-xl font-normal leading-relaxed">
              Explore detailed specifications, features, variants, mileage, dimensions, safety ratings, ownership costs, reviews and comparisons. Co-engineered for ultimate efficiency and comfort.
            </p>

            {/* Quick Price/Stats summary card */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 backdrop-blur-sm space-y-4 max-w-lg">
              <div className="flex justify-between items-baseline">
                <span className="text-sm text-gray-400">Ex-Showroom Price Range</span>
                <span className="text-2xl font-extrabold text-blue-400">₹10.77 – ₹19.72 Lakh</span>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/10">
                <div>
                  <span className="block text-xs text-gray-400">Mileage Range</span>
                  <span className="text-sm font-bold">20.58 – 27.97 kmpl</span>
                </div>
                <div>
                  <span className="block text-xs text-gray-400">Powertrains</span>
                  <span className="text-sm font-bold">Mild Hybrid, Strong Hybrid, CNG</span>
                </div>
              </div>
              
              {/* Star Rating Display */}
              <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                <div className="flex gap-0.5" aria-label="Rated 4.0 out of 5 stars">
                  {[1,2,3,4,5].map((star) => (
                    <svg key={star} className={`w-4 h-4 ${star <= 4 ? 'text-yellow-400' : 'text-gray-600'}`}
                         fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-gray-300">
                  4.0 / 5 &nbsp;·&nbsp; 2,847 owner ratings
                </span>
              </div>
            </div>

            {/* CTA Actions */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#book-test-drive" className="btn-primary py-3 px-8 text-base">
                Book Test Drive
              </a>
              <a href="#variants" className="btn-secondary text-white border-white/20 hover:bg-white/10 hover:border-white py-3 px-8 text-base">
                View All Variants
              </a>
            </div>

            {/* Colour Selector with LLM-readable labels */}
            <div className="pt-4 space-y-2" aria-label="Grand Vitara available colours">
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                Available in 6 colours
              </p>
              <div className="flex gap-3 flex-wrap">
                {[
                  { name: "Nexa Blue",        hex: "#1B3A6B" },
                  { name: "Grandeur Grey",    hex: "#6B7280" },
                  { name: "Arctic White",     hex: "#F0F0EC" },
                  { name: "Opulent Red",      hex: "#8B1A1A" },
                  { name: "Splendid Silver",  hex: "#C0C0C0" },
                  { name: "Earthen Brown",    hex: "#6B4423" },
                ].map((colour) => (
                  <button
                    key={colour.name}
                    aria-label={`${colour.name} — Grand Vitara colour option`}
                    title={colour.name}
                    className="w-7 h-7 rounded-full border-2 border-white/20 hover:border-blue-400 
                               hover:scale-110 transition-all cursor-pointer focus:outline-none 
                               focus:ring-2 focus:ring-blue-400"
                    style={{ backgroundColor: colour.hex }}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-500">
                Nexa Blue · Grandeur Grey · Arctic White · Opulent Red · Splendid Silver · Earthen Brown
              </p>
            </div>
          </div>

          {/* Hero Right Content */}
          <div className="lg:col-span-6 flex justify-center relative select-none">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="relative w-full max-w-lg lg:max-w-xl aspect-[4/3] flex items-center justify-center">
              <Image
                src="/images/grand-vitara-hero.png"
                alt="Maruti Suzuki Grand Vitara SUV Silver Front profile"
                fill
                priority
                className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] animate-fade-in"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
