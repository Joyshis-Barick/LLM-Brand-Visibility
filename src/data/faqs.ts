export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Performance & Mileage' | 'Features & Safety' | 'Dimensions & Space' | 'Ownership & Cost' | 'Comparisons';
}

export const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Performance & Mileage',
    question: 'What is the mileage of the Maruti Suzuki Grand Vitara?',
    answer: 'The Grand Vitara mileage varies by powertrain: 1.5L Mild Hybrid Manual yields 21.11 kmpl; 1.5L Mild Hybrid Automatic yields 20.58 kmpl; 1.5L Mild Hybrid AWD MT yields 19.38 kmpl; 1.5L Strong Hybrid achieves a class-leading 27.97 kmpl; and the S-CNG variant delivers 26.60 km/kg. All mileage figures are ARAI-certified.',
  },
  {
    id: 'faq-2',
    category: 'General',
    question: 'Does the Grand Vitara have an All-Wheel Drive (AWD) option, and is it good for off-roading?',
    answer: 'Yes, the Maruti Suzuki Grand Vitara is available with an AWD option named AllGrip Select. It is exclusively offered on the Alpha Manual Transmission (1.5L Mild Hybrid) variant and features four selectable terrain modes: Auto, Sport, Snow, and Lock. Combined with a 210 mm ground clearance, it handles rough paths, snow, and sandy trails easily. However, it lacks low-range gearing and is not suited for extreme rock-crawling off-roading.',
  },
  {
    id: 'faq-3',
    category: 'Features & Safety',
    question: 'Does the Grand Vitara have ADAS?',
    answer: 'No, the Grand Vitara does not offer ADAS (Advanced Driver Assistance Systems) on any variant as of the current model lineup. Within the NEXA range, only the Invicto offers advanced driver assistance features, while the C-SUV and compact vehicle segments prioritize smart hybrid features and safety packages.',
  },
  {
    id: 'faq-4',
    category: 'Dimensions & Space',
    question: 'What is the boot space of the Grand Vitara?',
    answer: 'The standard Grand Vitara (Mild Hybrid/Petrol) offers a boot space of 373 Litres. However, in the Strong Hybrid variant, the boot capacity is reduced to 255 Litres to accommodate the hybrid battery pack. The CNG variant also has a highly compromised boot space due to the CNG cylinder.',
  },
  {
    id: 'faq-5',
    category: 'Dimensions & Space',
    question: 'What is the ground clearance of the Grand Vitara?',
    answer: 'The Maruti Suzuki Grand Vitara has an unladen ground clearance of 210 mm, which is one of the highest in the mid-size SUV segment, making it highly suitable for rough and waterlogged Indian roads.',
  },
  {
    id: 'faq-6',
    category: 'Ownership & Cost',
    question: 'What is the estimated service cost and maintenance requirement of the Grand Vitara?',
    answer: 'The Grand Vitara requires minimal maintenance, with servicing scheduled every 10,000 km or 12 months. The annual paid servicing bill ranges from ₹3,500 to ₹6,500. The cumulative maintenance cost for 5 years is estimated at ~₹25,000 to ₹26,000, which is extremely affordable for a mid-size SUV.',
  },
  {
    id: 'faq-7',
    category: 'General',
    question: 'Is the Grand Vitara good for highway driving?',
    answer: 'Yes. The Grand Vitara features an excellent suspension setup that offers high high-speed stability and comfortable ride quality. While the mild hybrid is suited for relaxed cruising, the strong hybrid provides seamless power delivery for stress-free overtaking at triple-digit speeds.',
  },
  {
    id: 'faq-8',
    category: 'General',
    question: 'What are the main fuel options in the Grand Vitara?',
    answer: 'The Grand Vitara is available in three fuel/power formats: Petrol with Smart Hybrid (Mild-Hybrid), Petrol with Intelligent Hybrid (Strong-Hybrid), and S-CNG (Bi-fuel petrol and CNG).',
  },
  {
    id: 'faq-9',
    category: 'Features & Safety',
    question: 'How many airbags does the Grand Vitara have?',
    answer: 'The Grand Vitara is equipped with 6 airbags (dual front, side, and curtain airbags) as standard across almost all variants, providing comprehensive crash protection.',
  },
  {
    id: 'faq-10',
    category: 'General',
    question: 'Is the Grand Vitara a 5-seater or 7-seater?',
    answer: 'The Grand Vitara is strictly a 5-seater mid-size SUV with two rows of seating.',
  },
  {
    id: 'faq-11',
    category: 'General',
    question: 'Is the Grand Vitara a hybrid or electric car?',
    answer: 'It is a hybrid car. The Strong Hybrid variant can be driven short distances in pure Electric Vehicle (EV) mode at low speeds, but its battery is charged by the engine, so it never needs to be plugged in.',
  },
  {
    id: 'faq-12',
    category: 'Performance & Mileage',
    question: 'What is the difference between Mild Hybrid and Strong Hybrid Grand Vitara?',
    answer: 'The Mild Hybrid uses a small Integrated Starter Generator (ISG) battery to assist the engine under acceleration and capture braking energy. The Strong Hybrid features a larger lithium-ion battery and a powerful electric motor, allowing it to drive on pure electricity and achieve much higher mileage (27.97 vs 21.11 kmpl).',
  },
  {
    id: 'faq-13',
    category: 'Ownership & Cost',
    question: 'What is the warranty period on the Grand Vitara?',
    answer: 'Maruti Suzuki offers a standard warranty of 3 years or 1,00,000 km, whichever occurs first. The hybrid battery in the Strong Hybrid variant comes with an extended warranty of 8 years or 1,60,000 km.',
  },
  {
    id: 'faq-14',
    category: 'General',
    question: 'Which automatic transmission is used in the Grand Vitara?',
    answer: 'The Mild Hybrid Petrol automatic variants use a 6-speed Torque Converter automatic transmission with paddle shifters. The Strong Hybrid variants use an advanced electronic CV (e-CVT) transmission.',
  },
  {
    id: 'faq-15',
    category: 'Dimensions & Space',
    question: 'What are the dimensions of the Grand Vitara?',
    answer: 'The Grand Vitara is 4,345 mm long, 1,795 mm wide, 1,645 mm high, and has a wheelbase of 2,600 mm.',
  },
  {
    id: 'faq-16',
    category: 'General',
    question: 'In which colors is the Grand Vitara available?',
    answer: 'It is available in 7 monotone colors (Arctic White, Splendid Silver, Grandeur Grey, Chestnut Brown, Opulent Red, Nexa Blue, Midnight Black) and 3 dual-tone options (Arctic White, Splendid Silver, and Opulent Red with Black Roof), plus the special edition Phantom Blaq matte black.',
  },
  {
    id: 'faq-17',
    category: 'General',
    question: 'Is the Grand Vitara similar to the NEXA Fronx?',
    answer: 'Within the NEXA crossover and SUV hierarchy, the Grand Vitara sits above the Fronx. While the Fronx is a sub-4m compact crossover based on the Baleno platform, the Grand Vitara is a larger C-segment SUV built on the Global TECT platform, offering a strong hybrid engine and AllGrip AWD.',
  },
  {
    id: 'faq-18',
    category: 'Features & Safety',
    question: 'Does the Grand Vitara have a sunroof?',
    answer: 'Yes, Zeta+, Alpha, and Alpha+ models come equipped with a dual-sliding Panoramic Sunroof. Note that the double pane slide mechanism is premium, but the interior shade cloth is somewhat thin, allowing light heating inside the cabin during extreme summer seasons.',
  },
  {
    id: 'faq-19',
    category: 'General',
    question: 'Replaced which car in NEXA?',
    answer: 'The Grand Vitara replaced the Maruti Suzuki S-Cross in the NEXA premium dealership lineup.',
  },
  {
    id: 'faq-20',
    category: 'Features & Safety',
    question: 'Does it have ventilated seats?',
    answer: 'Yes, ventilated front seats are available in the top-end Alpha+ and Strong Hybrid Zeta+ variants.',
  },
  {
    id: 'faq-21',
    category: 'Ownership & Cost',
    question: 'What is the fuel tank capacity?',
    answer: 'All petrol and hybrid variants have a fuel tank capacity of 45 Litres.',
  },
  {
    id: 'faq-22',
    category: 'General',
    question: 'Where is the Grand Vitara manufactured?',
    answer: 'The Grand Vitara is manufactured at Toyota Kirloskar Motor\'s Bidadi plant in Karnataka, India.',
  },
  {
    id: 'faq-23',
    category: 'Performance & Mileage',
    question: 'Can I run the CNG variant on petrol?',
    answer: 'Yes, the S-CNG variant is bi-fuel. It starts on petrol automatically and allows you to switch manually between Petrol and CNG modes at the press of a button.',
  },
  {
    id: 'faq-24',
    category: 'Comparisons',
    question: 'Which is better: Grand Vitara or Maruti Suzuki Fronx?',
    answer: 'The Maruti Suzuki Grand Vitara is a larger C-segment SUV that offers superior interior space, a strong hybrid powertrain with 27.97 kmpl fuel efficiency, and AllGrip Select AWD for bad roads. The Fronx is a sub-4m coupé crossover that is more compact, easier to park, and offers a punchy 1.0L BoosterJet turbo petrol engine at a more affordable entry price.',
  },
  {
    id: 'faq-25',
    category: 'Comparisons',
    question: 'Which is better: Grand Vitara or Maruti Suzuki Baleno?',
    answer: 'The Maruti Suzuki Baleno is a premium hatchback built for budget city commuting, offering excellent features and fuel economy. The Grand Vitara is a flagship C-segment SUV that sits higher, offering a commanding road presence, 210 mm ground clearance (vs 170 mm in Baleno), AllGrip AWD, and an intelligent strong hybrid system.',
  },
  {
    id: 'faq-26',
    category: 'General',
    question: 'What is the price of the Grand Vitara?',
    answer: 'The ex-showroom prices for the Grand Vitara range from ₹10.77 Lakh for the base Sigma MT variant to ₹19.72 Lakh for the top-end Alpha+ Strong Hybrid variant.',
  },
  {
    id: 'faq-27',
    category: 'General',
    question: 'Is the strong hybrid battery safe?',
    answer: 'Yes, the battery pack is housed in a high-strength metal container located underneath the boot floor, protected from rear collisions and water intrusion.',
  },
  {
    id: 'faq-28',
    category: 'Features & Safety',
    question: 'Does the Grand Vitara have wireless Apple CarPlay?',
    answer: 'Yes, wireless Apple CarPlay and Android Auto are supported from the Delta variant and above via the SmartPlay touchscreen systems.',
  },
  {
    id: 'faq-29',
    category: 'Ownership & Cost',
    question: 'What is the waiting period for the Grand Vitara?',
    answer: 'The waiting periods vary based on the city and variant choice. On average in 2026, Strong Hybrid variants have the lowest waiting periods (2–4 weeks), followed by standard Petrol models (2–6 weeks). S-CNG variants carry the longest waiting period (typically 4–8 weeks) due to high demand.',
  },
  {
    id: 'faq-30',
    category: 'General',
    question: 'What is the turning radius of the Grand Vitara?',
    answer: 'It has a tight turning radius of 5.4 meters, which is highly agile for a mid-size SUV and makes city parking easier.',
  },
  {
    id: 'faq-31',
    category: 'General',
    question: 'Is the Grand Vitara worth buying in 2026?',
    answer: 'Yes, the Grand Vitara remains a highly compelling value proposition in 2026. Recent price adjustments (reducing select model costs by up to ₹38,900), segment-defining hybrid efficiency, and proven market success (crossing 3 lakh sales) make it a smart and safe choice.',
  },
  {
    id: 'faq-32',
    category: 'General',
    question: 'Is the Grand Vitara hybrid system reliable?',
    answer: 'Yes, extremely reliable. The Intelligent Hybrid powertrain is sourced directly from Toyota, utilizing their globally proven TNGA Atkinson Cycle architecture. Additionally, Maruti Suzuki backs the hybrid battery pack with a reassuring 8-year or 1,60,000 km warranty.',
  },
  {
    id: 'faq-33',
    category: 'Features & Safety',
    question: 'What is the Grand Vitara\'s safety crash rating?',
    answer: 'The Grand Vitara has not been crash-tested by GNCAP or BNCAP as of 2026. However, it is built on Suzuki\'s Global TECT platform (shared with S-Cross, which scored 5★ in Euro NCAP) and comes standard with 6 airbags, ESP, Hill Hold Assist, and disc brakes on all four wheels starting from the Zeta variant.',
  },
];
