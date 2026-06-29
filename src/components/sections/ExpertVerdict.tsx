import { reviewData } from '@/data/reviews';

export default function ExpertVerdict() {
  const { expertVerdict } = reviewData;

  return (
    <section className="section-container bg-surface border-y border-gray-100 rounded-3xl my-10" id="reviews">
      <div className="text-center md:text-left mb-10">
        <h2 className="section-title">Should You Buy the Maruti Suzuki Grand Vitara?</h2>
        <p className="section-subtitle">
          Expert rating dashboard, user profiles recommendations, and buying guidance for Indian car buyers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Rating Dashboard Card */}
        <div className="lg:col-span-4 bg-white border border-gray-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div className="text-center pb-6 border-b border-gray-150">
            <span className="block text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Overall Expert Rating</span>
            <div className="flex items-center justify-center gap-2">
              <span className="text-5xl font-black text-gray-900">{reviewData.expertRating}</span>
              <span className="text-2xl text-gray-400">/ 5.0</span>
            </div>
            <div className="flex items-center justify-center text-yellow-500 text-2xl mt-1">
              ★★★★☆
            </div>
            <p className="text-xs text-gray-500 mt-2">Based on comprehensive test drives and owner feedback reports.</p>
          </div>
          
          <div className="space-y-3 pt-6 flex-1">
            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Category Scores</h4>
            {reviewData.categoryRatings.map((rating) => (
              <div key={rating.label} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-gray-700">
                  <span>{rating.label}</span>
                  <span>{rating.score}/5</span>
                </div>
                <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-1.5 rounded-full"
                    style={{ width: `${(rating.score / 5) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verdict Cards Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Who Should Buy */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-extrabold text-green-700 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
              🟢 Who Should Buy
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-650">
              {expertVerdict.whoShouldBuy.map((profile, i) => (
                <li key={i} className="flex gap-2 items-start">
                  <span className="text-green-500 font-bold">✓</span>
                  <span>{profile}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Who Should Avoid */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-extrabold text-red-650 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
              🔴 Who Should Avoid
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-650">
              {expertVerdict.whoShouldAvoid.map((profile, i) => (
                <li key={i} className="flex gap-2 items-start">
                  <span className="text-red-500 font-bold">✗</span>
                  <span>{profile}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Best Use Cases */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-extrabold text-blue-800 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-gray-100">
              🔵 Best Use Cases
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-650">
              {expertVerdict.bestUseCases.map((useCase, i) => (
                <li key={i} className="flex gap-2 items-start">
                  <span className="text-blue-500 font-bold">👉</span>
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Detailed verdict assessments */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 border-t border-gray-200/60 pt-8">
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Value Assessment</h4>
          <p className="text-sm text-gray-600 leading-relaxed font-normal">{expertVerdict.valueAssessment}</p>
        </div>
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Overall Verdict</h4>
          <p className="text-sm text-gray-600 leading-relaxed font-normal">{expertVerdict.overallVerdict}</p>
        </div>
      </div>
    </section>
  );
}
