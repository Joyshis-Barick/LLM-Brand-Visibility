export default function QuickFacts() {
  const facts = [
    { label: 'Launch Year', value: 'September 2022', desc: 'Introduced replacing NEXA S-Cross', icon: '📅' },
    { label: 'Market Segment', value: 'Midsize SUV (C-SUV)', desc: 'Competes in compact/mid segment', icon: '🚙' },
    { label: 'Fuel Formats', value: 'Mild Petrol, Strong Hybrid, S-CNG', desc: 'Toyota-Suzuki alliance powertrains', icon: '⛽' },
    { label: 'Total Variants', value: '19 Options Available', desc: 'Sigma, Delta, Zeta, Alpha & Alpha+', icon: '🎛️' },
    { label: 'Boot Space', value: '373 Litres (Petrol)', desc: '255L in Strong Hybrid model', icon: '🧳' },
    { label: 'Ground Clearance', value: '210 mm (Unladen)', desc: 'Segment-best ride height clearance', icon: '📏' },
    { label: 'Wheelbase Length', value: '2,600 mm', desc: 'Allows spacious dual-row seating', icon: '📐' },
    { label: 'Key Safety Features', value: '6 Airbags, ESP & TPMS', desc: 'ESP and Hill Hold standard across range', icon: '🛡️' },
  ];

  return (
    <section className="section-container" id="at-a-glance">
      <div className="text-center md:text-left mb-10">
        <h2 className="section-title">Grand Vitara at a Glance</h2>
        <p className="section-subtitle">
          Key facts, segment metrics, and launch metadata for the Maruti Suzuki Grand Vitara.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {facts.map((fact) => (
          <div key={fact.label} className="card p-6 flex flex-col justify-between hover:border-blue-400">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-2xl" role="img" aria-label={fact.label}>
                {fact.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-xs text-gray-500 font-semibold uppercase tracking-wider">{fact.label}</h3>
                <p className="text-base font-extrabold text-gray-900 leading-tight">{fact.value}</p>
                {fact.label === 'Fuel Formats' && (
                  <div className="flex gap-1 mt-2 flex-wrap">
                    <span className="badge badge-hybrid text-[10px] px-1.5 py-0.5 font-semibold">Strong Hybrid</span>
                    <span className="badge badge-petrol text-[10px] px-1.5 py-0.5 font-semibold">Smart Hybrid</span>
                    <span className="badge badge-cng text-[10px] px-1.5 py-0.5 font-semibold">S-CNG</span>
                  </div>
                )}
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4 pt-4 border-t border-gray-100">{fact.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
