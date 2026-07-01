'use client';

import { useState } from 'react';
import { reviewData } from '@/data/reviews';
import { analytics } from '@/lib/analytics';

export default function UserReviewIntelligence() {
  const [selectedRating, setSelectedRating] = useState<5 | 4 | 3 | 2 | 1>(5);

  const handleRatingSelect = (rating: 5 | 4 | 3 | 2 | 1) => {
    setSelectedRating(rating);
    // Track event in our GA4 telemetry
    analytics.variantFilter('review_rating_filter', String(rating));
  };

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
        <div className="lg:col-span-4 bg-surface border border-gray-250/60 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-5 text-center">
            <div>
              <span className="block text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Overall User Rating</span>
              <div className="flex items-center justify-center gap-1.5">
                <span className="text-5xl font-black text-gray-900">{reviewData.overallRating.toFixed(1)}</span>
                <span className="text-xl text-gray-400">/ 5.0</span>
              </div>
              <div className="flex items-center justify-center text-yellow-500 text-2xl mt-1">
                ★★★★☆
              </div>
              <p className="text-xs text-gray-500 font-medium mt-1">Based on {reviewData.totalReviews.toLocaleString()} verified owner reports.</p>
            </div>

            {/* Rating Breakdown */}
            <div className="border-t border-gray-200/80 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider text-left mb-2">Rating Breakdown</h4>
              <div className="space-y-1.5">
                {([5, 4, 3, 2, 1] as const).map((rating) => {
                  const count = reviewData.ratingCounts[rating];
                  const percentage = ((count / reviewData.totalReviews) * 100).toFixed(1);
                  const isActive = selectedRating === rating;
                  return (
                    <button
                      key={rating}
                      onClick={() => handleRatingSelect(rating)}
                      className={`w-full flex items-center gap-3 text-left px-2.5 py-1.5 rounded-xl transition-all border ${
                        isActive
                          ? 'bg-blue-50/70 border-blue-200 text-blue-900 shadow-sm font-semibold'
                          : 'bg-white/50 border-gray-200/40 hover:bg-gray-100 hover:border-gray-250 text-gray-700'
                      }`}
                    >
                      <span className="text-xs font-bold w-9 shrink-0 flex items-center gap-0.5">
                        {rating} <span className="text-yellow-500">★</span>
                      </span>
                      <div className="flex-1 bg-gray-200/80 h-2.5 rounded-full overflow-hidden">
                        <div
                          className={`h-2.5 rounded-full transition-all duration-500 ${
                            isActive ? 'bg-blue-600' : 'bg-yellow-500'
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold w-12 text-right shrink-0 text-gray-500">
                        {count.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[10px] text-gray-400 font-medium text-left mt-1.5">
                💡 Tip: Click on a rating bar to filter verified owner testimonials below.
              </p>
            </div>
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
      <div className="space-y-6 mt-12 pt-8 border-t border-gray-200/80">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-150">
          <div>
            <h3 className="font-extrabold text-gray-900 text-lg">Verified Owner Reviews</h3>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              Showing top 3 testimonials for {selectedRating}-star rating
            </p>
          </div>
          
          {/* Star Filter Tabs */}
          <div className="flex items-center gap-1 bg-gray-100 p-1.5 rounded-xl border border-gray-200/40 w-fit shrink-0 self-start sm:self-auto">
            {([5, 4, 3, 2, 1] as const).map((rating) => (
              <button
                key={rating}
                onClick={() => handleRatingSelect(rating)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedRating === rating
                    ? 'bg-white text-blue-650 shadow-sm border border-gray-200/60'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/40'
                }`}
              >
                {rating} ★
              </button>
            ))}
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviewData.userReviews.map((rev, index) => {
            const isActive = rev.rating === selectedRating;
            return (
              <div
                key={index}
                className={`card p-6 border flex flex-col justify-between hover:border-blue-400 bg-white transition-all duration-300 ${
                  isActive ? 'border-l-4 border-l-blue-600 shadow-sm' : 'hidden'
                }`}
                style={{ display: isActive ? 'flex' : 'none' }}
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
