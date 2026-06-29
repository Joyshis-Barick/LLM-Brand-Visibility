'use client';

import { faqItems } from '@/data/faqs';
import { analytics } from '@/lib/analytics';

export default function FAQSection() {
  const handleToggle = (e: React.SyntheticEvent<HTMLDetailsElement>) => {
    const details = e.currentTarget;
    const question = details.querySelector('summary')?.textContent || '';
    if (details.open) {
      analytics.faqOpen(question);
    } else {
      analytics.faqClose(question);
    }
  };

  // Group FAQs by category
  const categories = Array.from(new Set(faqItems.map((item) => item.category)));

  return (
    <section className="section-container bg-surface border-y border-gray-100 rounded-3xl my-10" id="faq">
      <div className="text-center md:text-left mb-10">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">
          Find authoritative answers to all your questions regarding Grand Vitara pricing, specifications, safety, and comparisons.
        </p>
      </div>

      <div className="space-y-8">
        {categories.map((cat) => {
          const catItems = faqItems.filter((item) => item.category === cat);
          return (
            <div key={cat} className="space-y-4">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider pl-2">
                {cat} Questions
              </h3>
              <div className="space-y-3">
                {catItems.map((item) => (
                  <details
                    key={item.id}
                    onToggle={handleToggle}
                    className="group bg-white border border-gray-200 rounded-xl transition-all"
                  >
                    <summary className="font-semibold text-sm sm:text-base text-gray-800 p-4 list-none cursor-pointer flex items-center justify-between hover:bg-gray-50 focus:text-blue-600">
                      <span>{item.question}</span>
                    </summary>
                    <div className="faq-answer px-4 pb-4 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-50 bg-gray-50/30">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
