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
  ratingCounts: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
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
  ratingCounts: {
    5: 1211,
    4: 900,
    3: 400,
    2: 200,
    1: 136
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
    // 5-Star Reviews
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
      name: 'Rajesh Patel',
      location: 'Ahmedabad, Gujarat',
      variant: 'Alpha+ Strong Hybrid',
      rating: 5,
      type: 'positive',
      date: 'June 10, 2026',
      title: 'Superb refinement and luxury feel',
      comment: 'The noise insulation is top-notch, and the electric drive makes it feel like an expensive luxury car. Highly recommend the panoramic sunroof model.',
    },
    // 4-Star Reviews
    {
      name: 'Sanjay Krishnan',
      location: 'Chennai, TN',
      variant: 'Zeta MT (Mild Hybrid)',
      rating: 4,
      type: 'positive',
      date: 'March 15, 2026',
      title: 'Great value and solid build quality',
      comment: 'Excellent family SUV. Average mileage is around 16 kmpl in city and 19 kmpl on highways. Cabin space is good, and 6 airbags standard give absolute peace of mind.',
    },
    {
      name: 'Meera Deshmukh',
      location: 'Mumbai, Maharashtra',
      variant: 'Delta AT (Mild Hybrid)',
      rating: 4,
      type: 'positive',
      date: 'May 02, 2026',
      title: 'Smooth automatic, very comfortable commuter',
      comment: 'The torque converter automatic is extremely smooth in city traffic. Shift quality is seamless. Only wish the engine had a bit more punch on open highways during full loads.',
    },
    {
      name: 'Anil Mehta',
      location: 'Pune, Maharashtra',
      variant: 'Alpha MT (Mild Hybrid)',
      rating: 4,
      type: 'positive',
      date: 'June 20, 2026',
      title: 'Very comfortable ride quality and features',
      comment: 'Suspension setup is perfect for Indian roads. The car glides over potholes easily. Backseat space is comfortable, and NEXA features are highly user-friendly.',
    },
    // 3-Star Reviews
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
    {
      name: 'Kunal Sen',
      location: 'Kolkata, WB',
      variant: 'Sigma MT (Mild Hybrid)',
      rating: 3,
      type: 'negative',
      date: 'April 22, 2026',
      title: 'Decent base model but missing basic features',
      comment: 'It is a good entry-level mid-size SUV with all safety features standard. However, the engine feels lethargic when fully loaded, and you have to spend a lot on aftermarket accessories.',
    },
    // 2-Star Reviews
    {
      name: 'Harish Verma',
      location: 'Bengaluru, Karnataka',
      variant: 'Delta MT (Mild Hybrid)',
      rating: 2,
      type: 'negative',
      date: 'February 10, 2026',
      title: 'Underpowered engine and disappointing cabin plastics',
      comment: 'The 1.5L mild hybrid engine feels very sluggish on highways. Overtaking requires careful planning and downshifting. The plastic quality on the lower dashboard and door trims feels hard and cheap for a car at this price point.',
    },
    {
      name: 'Sunita Rao',
      location: 'Hyderabad, Telangana',
      variant: 'Alpha+ Strong Hybrid',
      rating: 2,
      type: 'negative',
      date: 'May 14, 2026',
      title: 'Sunroof shade is too thin for hot summers',
      comment: 'The panoramic sunroof is huge, but the shade cover is a thin fabric. In Hyderabad summers, the cabin gets extremely hot because heat passes right through it. AC has to work extra hard to cool the car.',
    },
    {
      name: 'Aditya Joshi',
      location: 'Lucknow, UP',
      variant: 'Zeta+ Strong Hybrid',
      rating: 2,
      type: 'negative',
      date: 'March 29, 2026',
      title: 'Boot space is too small for airport runs',
      comment: 'The battery placement in the strong hybrid occupies the under-boot area, reducing boot space significantly. We struggled to fit two large suitcases for airport runs. Had to fold the rear seats.',
    },
    // 1-Star Reviews
    {
      name: 'Ramesh Kumar',
      location: 'Gurugram, Haryana',
      variant: 'Alpha MT AWD',
      rating: 1,
      type: 'negative',
      date: 'January 18, 2026',
      title: 'Severe vibration issues and poor dealer support',
      comment: 'Faced engine vibrations within first 2000 km. The dealer kept the car for a week and couldn\'t resolve it, calling it \'normal behavior\'. Very disappointed with NEXA customer service.',
    },
    {
      name: 'Neha Gupta',
      location: 'Chandigarh',
      variant: 'Zeta MT (Mild Hybrid)',
      rating: 1,
      type: 'negative',
      date: 'March 03, 2026',
      title: 'Faulty battery and electrical glitches',
      comment: 'Within 3 months of ownership, the smart hybrid battery died twice. Had multiple warning lights on the instrument cluster. The car spent more time at the service center than with me.',
    },
    {
      name: 'Suresh Nair',
      location: 'Thiruvananthapuram, Kerala',
      variant: 'Delta CNG',
      rating: 1,
      type: 'negative',
      date: 'May 19, 2026',
      title: 'Extremely slow pickup and high highway noise',
      comment: 'CNG power drop is very noticeable. Highway driving is frustrating as the car struggles to cross 100 km/h with AC on. The cabin also gets very noisy at high speeds with poor NVH insulation.',
    },
  ],
};
