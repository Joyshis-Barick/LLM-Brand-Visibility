export default function QuestionAnswerSection() {
  const qaItems = [
    {
      id: 'mileage-question',
      question: 'What is the mileage of the Grand Vitara?',
      answer: 'The Grand Vitara mileage ranges between 20.58 kmpl and 27.97 kmpl depending on the drivetrain. The 1.5L Mild Hybrid Petrol manual achieves 21.11 kmpl, while the 6AT automatic delivers 20.58 kmpl. The AllGrip AWD variant offers 19.38 kmpl. The top-spec Strong Hybrid e-CVT achieves a class-leading ARAI fuel efficiency of 27.97 kmpl. The factory-fitted S-CNG variant delivers a fuel economy of 26.60 km/kg.',
      highlights: [
        { label: 'Strong Hybrid Mileage', value: '27.97 kmpl (ARAI)' },
        { label: 'CNG Fuel Economy', value: '26.60 km/kg' },
        { label: 'Mild Hybrid Manual', value: '21.11 kmpl' },
        { label: 'Real World Hybrid Avg', value: '20–22 kmpl' },
      ],
    },
    {
      id: 'engine-options-question',
      question: 'What engine options are available in the Grand Vitara?',
      answer: 'The SUV is available with three distinct engine configurations. The first is a 1.5-litre K15C 4-cylinder Mild Hybrid petrol engine (103 PS and 136.8 Nm) paired with a 5-speed MT or 6-speed automatic. The second is a Toyota-sourced 1.5-litre M15D 3-cylinder Atkinson Cycle Strong Hybrid engine producing a combined system power of 115.56 PS via an e-CVT automatic. The third is the 1.5-litre S-CNG bi-fuel engine delivering 87 PS in CNG mode (5MT only).',
      highlights: [
        { label: 'K15C Mild Hybrid Engine', value: '1462 cc / 103 PS' },
        { label: 'M15D Strong Hybrid System', value: '1490 cc / 115.56 PS' },
        { label: 'S-CNG Engine (CNG Mode)', value: '1462 cc / 87 PS' },
      ],
    },
    {
      id: 'awd-availability-question',
      question: 'Does the Grand Vitara have AWD?',
      answer: 'Yes, the Maruti Suzuki Grand Vitara offers an All-Wheel Drive (AWD) option. It uses Suzuki\'s ALLGRIP SELECT system, which is exclusively available in the top-end Alpha Manual Transmission (Mild Hybrid Petrol) variant. The system allows the driver to select between four modes: Auto (fuel efficiency-first 2WD), Sport (active AWD torque allocation), Snow (optimized traction on slippery tracks), and Lock (constant 50:50 torque split between front and rear axles).',
      highlights: [
        { label: 'AWD Variant Name', value: 'Alpha MT AWD AllGrip' },
        { label: 'Terrain Modes', value: 'Auto, Sport, Snow, Lock' },
        { label: 'AWD Transmission', value: '5-Speed Manual Only' },
      ],
    },
    {
      id: 'airbags-safety-question',
      question: 'How many airbags does the Grand Vitara have?',
      answer: 'The Maruti Suzuki Grand Vitara features 6 airbags (dual front, side, and curtain airbags) standard from the Zeta variant upwards, and dual front airbags on the entry-level Sigma and Delta. Standard active safety across all variants includes Electronic Stability Program (ESP), Hill Hold Assist, ABS with EBD, disc brakes on all four wheels, speed-sensing lock, and ISOFIX anchors.',
      highlights: [
        { label: 'Airbag Count', value: '6 Airbags (Zeta & Above)' },
        { label: 'Standard Braking', value: 'All 4 Disc Brakes' },
        { label: 'Standard Stability Control', value: 'ESP & Hill Hold' },
      ],
    },
    {
      id: 'dimensions-question',
      question: 'What are the dimensions of the Grand Vitara?',
      answer: 'The Grand Vitara has standard dimensions for a mid-size SUV. It measures 4,345 mm in length, 1,795 mm in width, and 1,645 mm in height. It features a wheelbase of 2,600 mm, an unladen ground clearance of 210 mm, and a turning radius of 5.4 meters.',
      highlights: [
        { label: 'Length × Width × Height', value: '4345 × 1795 × 1645 mm' },
        { label: 'Ground Clearance', value: '210 mm' },
        { label: 'Wheelbase Space', value: '2600 mm' },
      ],
    },
    {
      id: 'boot-space-question',
      question: 'What is the boot space of the Grand Vitara?',
      answer: 'The boot space capacity is 373 Litres in the standard mild hybrid and petrol models. In the Strong Hybrid variant, the boot space is reduced to 255 Litres to accommodate the lithium-ion hybrid battery pack beneath the floor board. In the S-CNG variant, the boot space is significantly compromised due to the large 60L water-equivalent CNG tank.',
      highlights: [
        { label: 'Mild Hybrid Boot Space', value: '373 Litres' },
        { label: 'Strong Hybrid Boot Space', value: '255 Litres' },
        { label: 'CNG Cylinder Volume', value: '60 Litres (Water Eq.)' },
      ],
    },
    {
      id: 'long-distance-question',
      question: 'Is the Grand Vitara suitable for long-distance driving?',
      answer: 'Absolutely. The Grand Vitara is highly suitable for long road trips due to its robust chassis design, comfort-tuned suspension, 210 mm ground clearance, and excellent NVH levels. Features like Cruise Control, panoramic sunroof, ventilated front seats, and a 360° camera reduce driver fatigue. The Strong Hybrid variant provides a massive driving range of over 1000+ km on a full 45L tank of petrol.',
      highlights: [
        { label: 'Estimated Driving Range', value: '1000+ km (Hybrid)' },
        { label: 'Ground Clearance safety', value: '210 mm' },
        { label: 'Comfort features', value: 'Ventilated seats, Cruise control' },
      ],
    },
    {
      id: 'fuel-tank-capacity-question',
      question: 'What is the fuel tank capacity of the Grand Vitara?',
      answer: 'The fuel tank capacity is 45 Litres for all petrol-only and petrol hybrid models. The S-CNG variant shares the 45-litre petrol tank and adds a 60-litre water equivalent CNG cylinder, enabling a combined range that easily covers interstate highway commutes.',
      highlights: [
        { label: 'Petrol Tank capacity', value: '45 Litres' },
        { label: 'CNG Cylinder volume', value: '60 Litres' },
        { label: 'Fuel Formats supported', value: 'Dual Fuel (Petrol + CNG)' },
      ],
    },
  ];

  return (
    <section className="section-container" id="geo-answers">
      <div className="text-center md:text-left mb-12">
        <h2 className="section-title">Everything You Need to Know About the Grand Vitara</h2>
        <p className="section-subtitle">
          Concise, query-optimized answers to the most common questions asked about Maruti Suzuki\'s flagship SUV.
        </p>
      </div>

      <div className="space-y-12">
        {qaItems.map((item) => (
          <article
            key={item.id}
            id={item.id}
            className="border-b border-gray-150 pb-10 last:border-b-0 scroll-mt-24"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Question Heading & Answer */}
              <div className="lg:col-span-8 space-y-4">
                <h3 className="text-xl sm:text-2xl font-extrabold text-primary flex items-start gap-2.5">
                  <span className="text-blue-500 text-base mt-1">❓</span>
                  <span>{item.question}</span>
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base pl-6 sm:pl-7">
                  {item.answer}
                </p>
              </div>

              {/* GEO Fact Card */}
              <div className="lg:col-span-4 pl-6 sm:pl-7 lg:pl-0">
                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-5">
                  <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-3">Key Facts Summary</h4>
                  <dl className="space-y-3">
                    {item.highlights.map((hl) => (
                      <div key={hl.label} className="flex justify-between items-baseline border-b border-blue-100/50 pb-2 last:border-b-0 last:pb-0">
                        <dt className="text-xs text-gray-500 font-medium">{hl.label}</dt>
                        <dd className="text-xs font-bold text-gray-900 text-right">{hl.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
