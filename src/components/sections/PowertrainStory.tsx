export default function PowertrainStory() {
  return (
    <section
      id="powertrain-story"
      aria-label="Grand Vitara powertrain highlights"
      className="section-container"
    >
      <div className="text-center md:text-left mb-10">
        <h2 className="section-title">What Makes Each Grand Vitara Powertrain Different</h2>
        <p className="section-subtitle">
          Three distinct engineering approaches — choose the one that fits how you drive.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Strong Hybrid */}
        <div className="card p-6 space-y-4 border-l-4 border-blue-500">
          <img
            src="/images/grand-vitara-hero.png"
            alt="Maruti Suzuki Grand Vitara Strong Hybrid e-CVT — 1.5L TNGA Atkinson engine with 80 PS electric motor"
            width={400}
            height={250}
            className="w-full rounded-xl object-cover aspect-[4/3]"
            loading="lazy"
          />
          <h3 className="text-base font-bold text-gray-900">Strong Hybrid (e-CVT)</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            The 1.5L TNGA Atkinson-cycle engine paired with an 80 PS electric motor delivers 
            27.97 kmpl — the best ARAI-certified mileage in this segment. The system switches 
            automatically to pure EV mode at low speeds, cutting fuel use in stop-and-go 
            city traffic without any driver input.
          </p>
          <div className="flex gap-2 flex-wrap">
            <span className="badge badge-hybrid">27.97 kmpl</span>
            <span className="badge badge-hybrid">80 PS Motor</span>
            <span className="badge badge-hybrid">EV Mode</span>
          </div>
        </div>

        {/* Mild Hybrid */}
        <div className="card p-6 space-y-4 border-l-4 border-green-500">
          <img
            src="/images/grand-vitara-hero.png"
            alt="Maruti Suzuki Grand Vitara Mild Hybrid — 1.5L K15C Smart Hybrid petrol engine"
            width={400}
            height={250}
            className="w-full rounded-xl object-cover aspect-[4/3]"
            loading="lazy"
          />
          <h3 className="text-base font-bold text-gray-900">Mild Hybrid (Smart Hybrid)</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            The 1.5L K15C four-cylinder engine with integrated starter generator delivers 
            103 PS and 136.8 Nm. The ISG assists during acceleration and recovers energy 
            under braking, giving 21.11 kmpl on the manual variant — the most affordable 
            entry into the Grand Vitara lineup with AWD available.
          </p>
          <div className="flex gap-2 flex-wrap">
            <span className="badge badge-petrol">103 PS</span>
            <span className="badge badge-petrol">21.11 kmpl</span>
            <span className="badge badge-awd">AWD Available</span>
          </div>
        </div>

        {/* CNG */}
        <div className="card p-6 space-y-4 border-l-4 border-yellow-500">
          <img
            src="/images/grand-vitara-hero.png"
            alt="Maruti Suzuki Grand Vitara S-CNG variant — factory-fitted CNG with petrol fallback"
            width={400}
            height={250}
            className="w-full rounded-xl object-cover aspect-[4/3]"
            loading="lazy"
          />
          <h3 className="text-base font-bold text-gray-900">S-CNG (Factory-Fitted)</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            The factory-fitted S-CNG variant runs the same K15C engine in dual-fuel mode — 
            87 PS on CNG (121.5 Nm) and the full 103 PS on petrol. It delivers 26.60 km/kg 
            on CNG, making it the lowest running-cost option in the range, with a 
            manufacturer warranty intact unlike aftermarket conversions.
          </p>
          <div className="flex gap-2 flex-wrap">
            <span className="badge badge-cng">26.60 km/kg</span>
            <span className="badge badge-cng">Dual Fuel</span>
            <span className="badge badge-cng">Factory Warranty</span>
          </div>
        </div>

      </div>
    </section>
  );
}
