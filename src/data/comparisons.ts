export interface Competitor {
  name: string;
  priceRange: string;
  engineOptions: string;
  maxPower: string;
  transmissions: string;
  length: string;
  width: string;
  wheelbase: string;
  bootSpace: string;
  groundClearance: string;
  bestMileage: string;
  diesel: 'Yes' | 'No';
  strongHybrid: 'Yes' | 'No';
  awd: 'Yes' | 'No';
  cng: 'Yes' | 'No';
  adas: 'Level 2' | 'Honda Sensing' | 'No';
  airbags: string;
  safetyRating: string;
  usp: string;
  verdict: string;
}

export const grandVitaraComparisonData: Competitor = {
  name: 'Grand Vitara',
  priceRange: '₹10.77–19.72L',
  engineOptions: '1.5 Petrol, Strong Hybrid, CNG',
  maxPower: '103 PS (Mild) / 116 PS (Hybrid)',
  transmissions: '5MT / 6AT / e-CVT',
  length: '4345 mm',
  width: '1795 mm',
  wheelbase: '2600 mm',
  bootSpace: '373 Litres',
  groundClearance: '210 mm',
  bestMileage: '27.97 kmpl',
  diesel: 'No',
  strongHybrid: 'Yes',
  awd: 'Yes',
  cng: 'Yes',
  adas: 'No',
  airbags: '6 Airbags (Standard)',
  safetyRating: 'Not Rated Yet',
  usp: 'Highest Fuel Efficiency (27.97 kmpl), Available AWD, Lowest Maintenance.',
  verdict: 'The smart, economical pick for city and long distance driving.',
};

export const competitors: Competitor[] = [
  {
    name: 'Hyundai Creta',
    priceRange: '₹10.79–20.50L',
    engineOptions: '1.5 NA, 1.5 Turbo Petrol, 1.5 Diesel',
    maxPower: '115 PS to 160 PS',
    transmissions: '6MT / IVT / 7DCT / 6AT',
    length: '4330 mm',
    width: '1790 mm',
    wheelbase: '2610 mm',
    bootSpace: '433 Litres',
    groundClearance: '190 mm',
    bestMileage: '21.8 kmpl (Diesel)',
    diesel: 'Yes',
    strongHybrid: 'No',
    awd: 'No',
    cng: 'No',
    adas: 'Level 2',
    airbags: '6 Airbags (Standard)',
    safetyRating: 'Not Rated Yet (New)',
    usp: 'Segment leader, loaded with tech, Level 2 ADAS, punchy turbo petrol engine.',
    verdict: 'Better for tech lovers and diesel highway buyers, but lacks hybrid mileage.',
  },
  {
    name: 'Kia Seltos',
    priceRange: '₹10.99–20.00L',
    engineOptions: '1.5 NA, 1.5 Turbo Petrol, 1.5 Diesel',
    maxPower: '115 PS to 160 PS',
    transmissions: '6MT / IVT / 6iMT / 7DCT / 6AT',
    length: '4460 mm',
    width: '1830 mm',
    wheelbase: '2690 mm',
    bootSpace: '433-447 Litres',
    groundClearance: '190 mm',
    bestMileage: '20.8 kmpl (Diesel)',
    diesel: 'Yes',
    strongHybrid: 'No',
    awd: 'No',
    cng: 'No',
    adas: 'Level 2',
    airbags: '6 Airbags (Standard)',
    safetyRating: '5★ BNCAP',
    usp: 'Bold styling, premium dual-pane screens, sporty interior, diesel option.',
    verdict: 'Choose if you want premium looks and sporty feel, though ride is slightly firm.',
  },
  {
    name: 'Toyota Hyryder',
    priceRange: '₹10.99–19.99L',
    engineOptions: '1.5 Petrol, Strong Hybrid, CNG',
    maxPower: '103 PS / 116 PS',
    transmissions: '5MT / 6AT / e-CVT',
    length: '4365 mm',
    width: '1795 mm',
    wheelbase: '2600 mm',
    bootSpace: '373 Litres',
    groundClearance: '210 mm',
    bestMileage: '27.97 kmpl',
    diesel: 'No',
    strongHybrid: 'Yes',
    awd: 'No', // Note: Hyryder AWD is not marketed/available actively like AllGrip
    cng: 'Yes',
    adas: 'No',
    airbags: '6 Airbags (Standard)',
    safetyRating: 'Not Rated Yet',
    usp: 'Toyota Brand Badge, shares identical specifications and mileage, hybrid focus.',
    verdict: 'Virtually identical; choose based on service network preference or dealership offers.',
  },
  {
    name: 'Honda Elevate',
    priceRange: '₹11.60–16.67L',
    engineOptions: '1.5 i-VTEC Petrol',
    maxPower: '121 PS',
    transmissions: '6MT / CVT',
    length: '4312 mm',
    width: '1790 mm',
    wheelbase: '2650 mm',
    bootSpace: '458 Litres',
    groundClearance: '220 mm',
    bestMileage: '16.92 kmpl',
    diesel: 'No',
    strongHybrid: 'No',
    awd: 'No',
    cng: 'No',
    adas: 'Honda Sensing',
    airbags: '6 Airbags (Standard)',
    safetyRating: 'Not Rated Yet',
    usp: 'Largest Boot Space (458L), High Ground Clearance (220mm), Honda reliability.',
    verdict: 'Simplistic, solid mechanical package. Better ride height but lacks fuel efficiency.',
  },
  {
    name: 'VW Taigun',
    priceRange: '₹11.00–19.30L',
    engineOptions: '1.0 TSI, 1.5 TSI Petrol',
    maxPower: '115 PS to 150 PS',
    transmissions: '6MT / 6AT / 7DSG',
    length: '4221 mm',
    width: '1760 mm',
    wheelbase: '2651 mm',
    bootSpace: '385 Litres',
    groundClearance: '188 mm',
    bestMileage: '19.98 kmpl',
    diesel: 'No',
    strongHybrid: 'No',
    awd: 'No',
    cng: 'No',
    adas: 'No',
    airbags: '6 Airbags (Standard)',
    safetyRating: '5★ GNCAP',
    usp: 'Exceptional driving dynamics, German build quality, 5★ crash test rating.',
    verdict: 'The ultimate driver\'s car. Harder riding and costlier parts but unmatched thrill.',
  },
];

export const comparisonCategories = [
  { label: 'Ex-Showroom Price', key: 'priceRange' },
  { label: 'Fuel & Engine Options', key: 'engineOptions' },
  { label: 'Maximum Power output', key: 'maxPower' },
  { label: 'Transmissions', key: 'transmissions' },
  { label: 'Length', key: 'length' },
  { label: 'Width', key: 'width' },
  { label: 'Wheelbase', key: 'wheelbase' },
  { label: 'Ground Clearance', key: 'groundClearance' },
  { label: 'Boot Space Capacity', key: 'bootSpace' },
  { label: 'Best Mileage (ARAI)', key: 'bestMileage' },
  { label: 'Diesel Engine Available', key: 'diesel' },
  { label: 'Strong Hybrid Tech', key: 'strongHybrid' },
  { label: 'CNG Tech Available', key: 'cng' },
  { label: 'All-Wheel Drive (AWD)', key: 'awd' },
  { label: 'ADAS Safety Suite', key: 'adas' },
  { label: 'Standard Airbag Count', key: 'airbags' },
  { label: 'Crash Safety Rating', key: 'safetyRating' },
  { label: 'Unique Selling Point (USP)', key: 'usp' },
];
