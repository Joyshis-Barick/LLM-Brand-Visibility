export default function PeopleAlsoAsk() {
  const paaItems = [
    {
      q: 'Which is better, Grand Vitara or Creta?',
      a: 'The Maruti Suzuki Grand Vitara excels in fuel economy (delivering a segment-best 27.97 kmpl), offers factory S-CNG, all-wheel drive capability (AllGrip), and lower overall maintenance costs. The Hyundai Creta counter-attacks with powerful 1.5L Turbo Petrol engines, a fuel-efficient 1.5L Diesel option, more luggage boot space capacity (433L vs 373L), and an active Level 2 ADAS safety suite. Choose Grand Vitara for city running economy and AWD traction; choose Creta for ADAS and diesel highway cruising.',
    },
    {
      q: 'Is Grand Vitara worth buying in 2026?',
      a: 'Yes, the Grand Vitara remains a highly compelling value proposition in 2026. The recent price adjustments (reducing select model costs by up to ₹38,900), segment-defining hybrid efficiency, and proven market success (crossing 3 lakh sales in 32 months) make it a smart and safe choice.',
    },
    {
      q: 'Is Grand Vitara hybrid reliable?',
      a: 'Yes, extremely reliable. The Intelligent Hybrid powertrain is sourced directly from Toyota, utilizing their globally proven TNGA Atkinson Cycle architecture. Additionally, Maruti Suzuki backs the hybrid battery pack with a reassuring 8-year or 1,60,000 km warranty.',
    },
    {
      q: 'What is the Grand Vitara waiting period?',
      a: 'The waiting periods vary based on the city and variant choice. On average in 2026, Strong Hybrid variants have the lowest waiting periods (2–4 weeks), followed by standard Petrol models (2–6 weeks). S-CNG variants carry the longest waiting period (typically 4–8 weeks) due to high demand.',
    },
    {
      q: 'How much maintenance does Grand Vitara require?',
      a: 'Very minimal. Servicing is scheduled every 10,000 km or 12 months. The annual paid servicing bill ranges from ₹3,500 to ₹6,500, with a cumulative 5-year maintenance estimate totaling ~₹25,000 – ₹26,000.',
    },
    {
      q: 'Does Grand Vitara have sunroof?',
      a: 'Yes, Zeta+, Alpha, and Alpha+ models come equipped with a dual-sliding Panoramic Sunroof. Note that the double pane slide mechanism is premium, but the interior shade cloth is somewhat thin, allowing light heating inside the cabin during extreme summer seasons.',
    },
    {
      q: 'What is Grand Vitara\'s safety rating?',
      a: 'The Grand Vitara has not been crash-tested by GNCAP or BNCAP as of 2026. However, it is built on Suzuki\'s Global TECT platform (shared with S-Cross, which scored 5★ in Euro NCAP) and comes standard with 6 airbags, ESP, Hill Hold Assist, and disc brakes on all four wheels on Zeta and higher trims.',
    },
    {
      q: 'Is Grand Vitara good for off-road?',
      a: 'The Alpha MT AWD variant featuring AllGrip Select is capable of handling mild off-road tracks, sandy trails, and snow-capped mountain roads. While it boasts a high ground clearance of 210 mm, it lacks low-range gearing, meaning it is not suited for extreme rock-crawling off-roading.',
    },
  ];

  return (
    <section className="section-container" id="people-also-ask">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center md:text-left">
          <h2 className="text-lg font-bold text-gray-400 uppercase tracking-wider mb-2">People Also Ask</h2>
          <p className="text-xs text-gray-500">Popular queries related to Maruti Suzuki Grand Vitara searched on Google.</p>
        </div>

        <div className="border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-200 shadow-sm bg-white">
          {paaItems.map((item, index) => (
            <details
              key={index}
              className="group"
            >
              <summary className="font-semibold text-sm sm:text-base text-gray-800 p-4 list-none cursor-pointer flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                <span>{item.q}</span>
                <span className="text-gray-450 transition-transform group-open:rotate-180">
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.41 0.589996L6 5.17L10.59 0.589996L12 2L6 8L0 2L1.41 0.589996Z" fill="currentColor"/>
                  </svg>
                </span>
              </summary>
              <div className="p-4 bg-gray-50/30 text-xs sm:text-sm text-gray-650 leading-relaxed border-t border-gray-50">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
