export interface CategoryRating {
  label: string;
  score: number;
}

export interface ProsConsItem {
  title: string;
  description: string;
}

export interface ExpertVerdict {
  whoShouldBuy: string[];
  whoShouldAvoid: string[];
  bestUseCases: string[];
  valueAssessment: string;
  overallVerdict: string;
}

export interface UserReview {
  name: string;
  location: string;
  variant: string;
  rating: number;
  type: 'positive' | 'negative';
  date: string;
  title: string;
  comment: string;
}

export interface ReviewData {
  overallRating: number;
  totalReviews: number;
  expertRating: number;
  categoryRatings: CategoryRating[];
  mostPraised: string[];
  commonComplaints: string[];
  sentiment: {
    positive: number;
    neutral: number;
    negative: number;
  };
  pros: ProsConsItem[];
  cons: ProsConsItem[];
  expertVerdict: ExpertVerdict;
  userReviews: UserReview[];
}

export const reviewData: ReviewData = {
  overallRating: 4.0,
  totalReviews: 2847,
  expertRating: 3.9,
  categoryRatings: [
    { label: 'Mileage & Economy', score: 4.5 },
    { label: 'Ride Comfort', score: 4.0 },
    { label: 'Safety & Equipment', score: 4.0 },
    { label: 'Features & Technology', score: 4.2 },
    { label: 'Engine Performance', score: 3.5 },
    { label: 'Value for Money', score: 4.0 },
  ],
  mostPraised: [
    'Exceptional real-world fuel economy (especially in the hybrid model)',
    'Stable and comfortable high-speed highway ride',
    'Feature-loaded top variants (Panoramic Sunroof, 360° camera, HUD)',
    'AWD option adds light off-roading capability',
    'High unladen ground clearance of 210 mm',
  ],
  commonComplaints: [
    'Rear seat shoulder width is tight for three large adults',
    'The engine lack of mid-range punch; tuned strictly for efficiency',
    'Significant boot space compromise in hybrid and CNG models',
    'Semi-transparent sunroof curtain allows some heat in peak summer',
    'No ADAS option available unlike competitors (Creta, Seltos)',
  ],
  sentiment: {
    positive: 72,
    neutral: 18,
    negative: 10,
  },
  pros: [
    { title: 'Exceptional Fuel Efficiency', description: 'Strong hybrid delivers up to 27.97 kmpl ARAI, which translates to over 20-22 kmpl in actual city driving.' },
    { title: 'Excellent Ride & Stability', description: 'The chassis and suspension absorb potholes effortlessly while maintaining solid composed posture on expressways.' },
    { title: 'AllGrip Select AWD', description: 'Only SUV in its direct segment to offer all-wheel-drive capability, enabling traction in wet, snowy, or muddy road surfaces.' },
    { title: 'Strong Safety Suite', description: 'Comes with standard 6 airbags, ESP, Hill Hold Assist, all-wheel disc brakes, and child ISOFIX anchors.' },
    { title: 'Low Maintenance cost', description: 'Vast service network, cheap spare parts availability, and low average service bill make it very easy on the pocket.' },
  ],
  cons: [
    { title: 'Lack of Sporty Power', description: 'The naturally aspirated 1.5L petrol is built for relaxed cruising. Acceleration from 0-100 km/h is slow compared to turbo models.' },
    { title: 'Reduced Luggage Space', description: 'The strong hybrid\'s battery and CNG cylinder eat into the boot capacity, making it tight for large family bags.' },
    { title: 'No ADAS Features', description: 'Lacks advanced driver assistance safety suite, which is popular in competitor vehicles.' },
    { title: 'Thin Sunroof Cover', description: 'The sunroof cloth is quite thin and transparent, allowing cabin heating when parked directly under the sun.' },
  ],
  expertVerdict: {
    whoShouldBuy: [
      'Daily city commuters looking to minimize running costs',
      'Buyers looking for bulletproof reliability and cheap long-term maintenance',
      'Drivers wanting the safety of AWD for wet or muddy road conditions',
      'Eco-conscious car buyers wanting active EV mode in city limits without plugging in',
    ],
    whoShouldAvoid: [
      'Enthusiasts wanting fast acceleration and sporty throttle responses',
      'Families who require maximum luggage space for long road trips',
      'Buyers who insist on cutting-edge Level 2 ADAS safety technology',
    ],
    bestUseCases: [
      'Stop-and-go bumper city traffic (Strong Hybrid is incredibly efficient here)',
      'Suburban weekend road trips with rough road tracks',
      'Daily commercial/office commutes with low running cost requirements (CNG variant)',
    ],
    valueAssessment: 'The Maruti Suzuki Grand Vitara is a highly practical, efficiency-first package. If you buy the Strong Hybrid, the fuel savings are massive. For budget buyers, the Sigma base model represents phenomenal entry-level value with standard safety features. While it is not a driver\'s performance car, it is the ultimate sensible buy in the C-SUV segment.',
    overallVerdict: 'A highly credible, robust SUV that prioritizes what Indian buyers love most: fuel efficiency, high ground clearance, premium comfort features, and trouble-free Maruti ownership.',
  },
  userReviews: [
    {
      name: 'Amit Sharma',
      location: 'New Delhi',
      variant: 'Zeta+ Strong Hybrid',
      rating: 5,
      type: 'positive',
      date: 'April 12, 2026',
      title: 'Incredible Fuel Economy in City Bumper Traffic!',
      comment: 'I am getting a consistent 22-24 kmpl mileage in Delhi traffic. The transition between EV mode and engine mode is completely seamless and quiet. Suspension absorbs rough patches beautifully. Extremely satisfied with NEXA services.',
    },
    {
      name: 'Priya Nair',
      location: 'Kochi, Kerala',
      variant: 'Alpha MT AWD (AllGrip)',
      rating: 5,
      type: 'positive',
      date: 'May 28, 2026',
      title: 'AWD works perfectly in Kerala Monsoons',
      comment: 'Loves the AWD traction control during heavy rainfall hill climbs. The vehicle feels planted at all times. High ground clearance (210mm) is a lifesaver on broken village roads. Seat comfort is excellent for long road trips.',
    },
    {
      name: 'Rohan Goel',
      location: 'Jaipur, Rajasthan',
      variant: 'Zeta CNG Manual',
      rating: 3,
      type: 'negative',
      date: 'June 05, 2026',
      title: 'CNG boot space is a massive compromise',
      comment: 'The CNG cylinder occupies almost the entire boot area. There is barely any space left to store luggage for weekend trips. Also, when driving in CNG mode with 5 passengers, the engine struggles a bit on steep flyovers.',
    },
    {
      name: 'Vikram Rathore',
      location: 'Noida, UP',
      variant: 'Delta AT (Mild Hybrid)',
      rating: 3,
      type: 'negative',
      date: 'June 18, 2026',
      title: 'Sluggish pickup and occasional infotainment lag',
      comment: 'Acceleration is very linear and slow — don\'t expect quick overtaking responses. The 6-speed gearbox is smooth but holds gears long on inclines. The 7-inch SmartPlay screen also shows occasional lags during wireless connection startups.',
    },
  ],
};
