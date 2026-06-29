import { reviewData } from '@/data/reviews';

export default function ProsConsSection() {
  return (
    <section className="section-container" id="pros-cons">
      <div className="text-center md:text-left mb-10">
        <h2 className="section-title">Grand Vitara Pros and Cons</h2>
        <p className="section-subtitle">
          An honest, balanced assessment of what makes the Grand Vitara a great choice, and where it falls short.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Pros */}
        <div className="bg-green-50/30 border border-green-100 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-lg font-bold">✓</span>
            <h3 className="text-lg font-extrabold text-green-900">Grand Vitara Advantages (Pros)</h3>
          </div>
          <div className="space-y-4">
            {reviewData.pros.map((pro, index) => (
              <div key={index} className="flex gap-3 items-start">
                <span className="text-green-500 font-bold text-base mt-0.5">●</span>
                <div>
                  <h4 className="font-bold text-sm text-gray-900 leading-snug">{pro.title}</h4>
                  <p className="text-xs text-gray-650 mt-0.5 leading-relaxed">{pro.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cons */}
        <div className="bg-red-50/30 border border-red-100 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-650 text-lg font-bold">✗</span>
            <h3 className="text-lg font-extrabold text-red-900">Grand Vitara Disadvantages (Cons)</h3>
          </div>
          <div className="space-y-4">
            {reviewData.cons.map((con, index) => (
              <div key={index} className="flex gap-3 items-start">
                <span className="text-red-500 font-bold text-base mt-0.5">●</span>
                <div>
                  <h4 className="font-bold text-sm text-gray-900 leading-snug">{con.title}</h4>
                  <p className="text-xs text-gray-650 mt-0.5 leading-relaxed">{con.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Summary Box for AI citation */}
      <div className="card-flat bg-blue-50/20 border border-blue-100/50 rounded-xl p-6 mt-8">
        <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-2">AI Summary / Verdict Overview</h4>
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
          The Maruti Suzuki Grand Vitara is defined by its exceptional hybrid fuel efficiency (27.97 kmpl), refined ride, available AllGrip AWD, and strong safety configuration. However, it compromises on sporty engine acceleration, luggage space capacity (specifically in hybrid/CNG variants), and is not equipped with ADAS driver assist systems.
        </p>
      </div>
    </section>
  );
}
