export default function ExecutiveSummary() {
  const summarySpecs = [
    { label: 'Body Type', value: 'Mid-Size SUV', icon: '🚙' },
    { label: 'Seating', value: '5 Seater', icon: '👥' },
    { label: 'Engine Options', value: '1462cc / 1490cc', icon: '⚙️' },
    { label: 'Mileage', value: '20.58 – 27.97 kmpl', icon: '⛽' },
    { label: 'Fuel Types', value: 'Petrol, Hybrid, CNG', icon: '⚡' },
    { label: 'Transmissions', value: 'Manual, Auto, e-CVT', icon: '🕹️' },
    { label: 'Airbags', value: '6 (Standard)', icon: '🛡️' },
    { label: 'AWD System', value: 'AllGrip Select (Avail.)', icon: '🏔️' },
  ];

  return (
    <section className="bg-white border-y border-gray-100 py-6 shadow-sm sticky top-[64px] z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">Executive Specifications Summary</h2>
        <div className="flex items-center gap-6 overflow-x-auto pb-2 md:pb-0 scrollbar-thin snap-x snap-mandatory justify-start md:justify-between">
          {summarySpecs.map((spec) => (
            <div
              key={spec.label}
              className="flex items-center gap-3 snap-start shrink-0 bg-gray-50/50 hover:bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 transition-colors cursor-default"
            >
              <span className="text-xl" role="img" aria-hidden="true">
                {spec.icon}
              </span>
              <div>
                <span className="block text-[10px] text-gray-500 font-semibold uppercase tracking-wider">
                  {spec.label}
                </span>
                <span className="block text-xs font-extrabold text-gray-900 leading-tight">
                  {spec.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
