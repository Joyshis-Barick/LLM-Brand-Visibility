import { reviewData } from '@/data/reviews';

export default function UserReviewIntelligence() {
  return (
    <section className="section-container" id="owner-reviews">
      <div className="text-center md:text-left mb-10">
        <h2 className="section-title">Owner Reviews & Ratings</h2>
        <p className="section-subtitle">
          Aggregated insights, sentiment analysis, and balanced feedback from 2,800+ Maruti Suzuki Grand Vitara owners.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
        
        {/* Overall Owner Score Card */}
        <div className="lg:col-span-4 bg-surface border border-gray-250/60 rounded-2xl p-6 flex flex-col justify-between text-center">
          <div className="space-y-2">
            <span className="block text-xs text-gray-500 font-bold uppercase tracking-wider">Overall User Rating</span>
            <div className="flex items-center justify-center gap-1.5">
              <span className="text-5xl font-black text-gray-900">{reviewData.overallRating.toFixed(1)}</span>
              <span className="text-xl text-gray-400">/ 5.0</span>
            </div>
            <div className="flex items-center justify-center text-yellow-500 text-2xl">
              ★★★★☆
            </div>
            <p className="text-xs text-gray-500 font-medium">Based on {reviewData.totalReviews.toLocaleString()} verified owner reports.</p>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider text-left">Sentiment Distribution</h4>
            <div className="space-y-2 text-left">
              {/* Positive */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-semibold text-gray-600">
                  <span>Positive Sentiment</span>
                  <span>{reviewData.sentiment.positive}%</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: `${reviewData.sentiment.positive}%` }} />
                </div>
              </div>
              {/* Neutral */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-semibold text-gray-600">
                  <span>Neutral Feedback</span>
                  <span>{reviewData.sentiment.neutral}%</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${reviewData.sentiment.neutral}%` }} />
                </div>
              </div>
              {/* Negative */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-semibold text-gray-600">
                  <span>Critical Feedback</span>
                  <span>{reviewData.sentiment.negative}%</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-2 rounded-full" style={{ width: `${reviewData.sentiment.negative}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Praised vs Criticized List */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Most Praised */}
          <div className="bg-white border border-gray-250/60 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-sm font-extrabold text-green-700 uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-100 pb-2">
              👍 Most Praised Highlights
            </h3>
            <ul className="space-y-3.5 text-xs sm:text-sm text-gray-700 font-medium">
              {reviewData.mostPraised.map((item, i) => (
                <li key={i} className="flex gap-2.5 items-start">
                  <span className="text-green-500 text-base font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Common Complaints */}
          <div className="bg-white border border-gray-250/60 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-sm font-extrabold text-red-650 uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-100 pb-2">
              👎 Common Owner Complaints
            </h3>
            <ul className="space-y-3.5 text-xs sm:text-sm text-gray-700 font-medium">
              {reviewData.commonComplaints.map((item, i) => (
                <li key={i} className="flex gap-2.5 items-start">
                  <span className="text-red-500 text-base font-bold">✗</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

      {/* Verified Owner Reviews Feed */}
      <div className="space-y-6 mt-12">
        <div className="flex items-center justify-between border-b border-gray-150 pb-4">
          <h3 className="font-extrabold text-gray-900 text-lg">Verified Owner Testimonials</h3>
          <span className="text-xs text-gray-500 font-medium">Showing top reviews</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviewData.userReviews.map((rev, index) => (
            <div
              key={index}
              className={`card p-6 border flex flex-col justify-between hover:border-gray-300 bg-white ${
                rev.type === 'positive' ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-red-500'
              }`}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h4 className="font-bold text-gray-950 text-sm sm:text-base leading-tight">{rev.title}</h4>
                    <span className="inline-block text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md mt-1.5">
                      {rev.variant}
                    </span>
                  </div>
                  <div className="flex flex-col items-end shrink-0">
                    <div className="text-yellow-500 text-sm">
                      {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}
                    </div>
                    <span className="text-[9px] text-gray-400 mt-1 font-medium">{rev.date}</span>
                  </div>
                </div>
                
                <p className="text-xs sm:text-sm text-gray-650 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-gray-100 mt-4 text-[11px]">
                <span className="w-6 h-6 rounded-full bg-gray-100 font-bold text-gray-700 flex items-center justify-center">
                  {rev.name[0]}
                </span>
                <div>
                  <span className="font-bold text-gray-900">{rev.name}</span>
                  <span className="text-gray-400 font-normal"> · Verified Owner from {rev.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
