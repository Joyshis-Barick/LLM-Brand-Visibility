import { competitors, grandVitaraComparisonData, comparisonCategories } from '@/data/comparisons';

export default function ComparisonHub() {
  return (
    <section className="section-container bg-surface-alt/40 border-y border-gray-100 rounded-3xl my-10" id="comparisons">
      <div className="text-center md:text-left mb-10">
        <h2 className="section-title">Grand Vitara vs Competitors</h2>
        <p className="section-subtitle">
          Compare specifications, prices, dimensions, and certified mileage of Maruti Suzuki Grand Vitara side-by-side with segment rivals.
        </p>
      </div>

      {/* Comparison Grid of Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {competitors.map((rival) => (
          <div key={rival.name} className="card p-6 flex flex-col justify-between hover:border-blue-400">
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Comparison Hub</span>
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">VS</span>
              </div>
              
              <div>
                <h3 className="font-extrabold text-gray-900 text-lg leading-tight">{rival.name}</h3>
                <p className="text-xs text-gray-400 mt-1">vs Grand Vitara specs</p>
              </div>

              <div className="space-y-2 pt-2 text-xs">
                <div className="flex justify-between border-b border-gray-100 pb-1.5">
                  <span className="text-gray-500 font-medium">Metric</span>
                  <span className="text-gray-500 font-medium">Grand Vitara</span>
                  <span className="text-gray-900 font-bold">{rival.name.split(' ')[1] || rival.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-50">
                  <span className="text-gray-500">Price</span>
                  <span className="text-blue-600 font-bold">{grandVitaraComparisonData.priceRange}</span>
                  <span className="font-semibold text-gray-800">{rival.priceRange}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-50">
                  <span className="text-gray-500">Mileage</span>
                  <span className="text-green-600 font-bold">{grandVitaraComparisonData.bestMileage}</span>
                  <span className="font-semibold text-gray-800">{rival.bestMileage}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-50">
                  <span className="text-gray-500">AWD</span>
                  <span className="text-green-600 font-bold">Yes (AllGrip)</span>
                  <span className="font-semibold text-gray-800">{rival.awd === 'Yes' ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-500">Hybrid</span>
                  <span className="text-green-600 font-bold">Yes (Strong)</span>
                  <span className="font-semibold text-gray-800">{rival.strongHybrid === 'Yes' ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Rival USP</h4>
              <p className="text-xs text-gray-650 leading-relaxed font-medium">{rival.usp}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Unified Comparison Table */}
      <div className="card overflow-hidden">
        <div className="p-5 border-b border-gray-150">
          <h3 className="text-base font-extrabold text-gray-900">Detailed Comparison Sheet</h3>
          <p className="text-xs text-gray-500 mt-1">Horizontal scrolling enabled. Swipe left or right to compare columns.</p>
        </div>
        
        <div className="overflow-x-auto scrollbar-thin">
          <table className="spec-table border-none w-full min-w-[900px]">
            <thead>
              <tr>
                <th className="sticky left-0 bg-gray-50 z-10 w-[200px]">Key Parameter</th>
                <th className="bg-blue-50/50 text-blue-900 font-bold">Grand Vitara</th>
                {competitors.map((c) => (
                  <th key={c.name}>{c.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonCategories.map((cat) => (
                <tr key={cat.key} className="hover:bg-gray-50/50">
                  <td className="sticky left-0 bg-white font-semibold text-gray-600 text-xs sm:text-sm border-r border-gray-100 py-3.5 px-4 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                    {cat.label}
                  </td>
                  <td className="bg-blue-50/20 text-xs sm:text-sm text-blue-900 font-bold py-3.5 px-4">
                    {(grandVitaraComparisonData as any)[cat.key]}
                  </td>
                  {competitors.map((rival) => {
                    const val = (rival as any)[cat.key];
                    // Highlight logic
                    const isGVWinner = (cat.key === 'bestMileage' && rival.name !== 'Toyota Hyryder') || 
                                     (cat.key === 'groundClearance' && rival.name !== 'Honda Elevate') || 
                                     (cat.key === 'awd' && val === 'No') || 
                                     (cat.key === 'strongHybrid' && val === 'No');
                    return (
                      <td key={rival.name} className={`text-xs sm:text-sm py-3.5 px-4 ${isGVWinner ? 'text-gray-700' : 'text-gray-900'}`}>
                        {val === 'Yes' ? '✅ Yes' : val === 'No' ? '❌ No' : val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
