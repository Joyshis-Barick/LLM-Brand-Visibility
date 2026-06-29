export interface Feature {
  id: string;
  name: string;
  description: string;
  icon: string;
  availableIn: string;
}

export interface FeatureCategory {
  id: string;
  name: string;
  icon: string;
  features: Feature[];
}

export const featureCategories: FeatureCategory[] = [
  {
    id: 'safety',
    name: 'Safety',
    icon: '🛡️',
    features: [
      { id: 'airbags', name: '6 Airbags', description: 'Dual front, side, and curtain airbags standard on almost all variants.', icon: '🎈', availableIn: 'Zeta and above standard (Dual front standard on base)' },
      { id: 'esp', name: 'ESP (Electronic Stability Program)', description: 'Helps maintain vehicle control during cornering or sudden maneuvers.', icon: '⚖️', availableIn: 'All variants' },
      { id: 'abs-ebd', name: 'ABS with EBD', description: 'Anti-lock Braking System with Electronic Brakeforce Distribution for controlled emergency stops.', icon: '🛑', availableIn: 'All variants' },
      { id: 'hill-hold', name: 'Hill Hold Assist', description: 'Prevents the vehicle from rolling back on steep inclines.', icon: '⛰️', availableIn: 'All variants' },
      { id: 'isofix', name: 'ISOFIX Anchors', description: 'Standard child seat mounts for safer family travels.', icon: '👶', availableIn: 'All variants' },
      { id: 'disc-brakes', name: 'All Wheel Disc Brakes', description: 'Front ventilated and rear solid disc brakes standard for superior braking performance.', icon: '💿', availableIn: 'All variants' },
      { id: 'camera-360', name: '360° View Camera', description: 'Provides a complete bird\'s-eye view of the vehicle surroundings for stress-free parking.', icon: '🎥', availableIn: 'Alpha / Alpha+ variants' },
      { id: 'tpms', name: 'Tyre Pressure Monitoring System', description: 'Real-time monitoring and warning for low tyre pressures.', icon: '🛞', availableIn: 'Delta and above' },
      { id: 'epb', name: 'Electronic Parking Brake', description: 'Automatic parking brake with auto-hold feature.', icon: '🅿️', availableIn: '6AT & e-CVT models' },
    ],
  },
  {
    id: 'exterior',
    name: 'Exterior',
    icon: '✨',
    features: [
      { id: 'led-headlamps', name: 'LED Projector Headlamps', description: 'Bi-Halogen / LED Projector headlamps for brilliant illumination.', icon: '💡', availableIn: 'Delta and above' },
      { id: 'led-tail', name: 'NEXA 3-Element LED Tail Lamps', description: 'Distinctive signature sweeping tail light bar across the tailgate.', icon: '🚨', availableIn: 'All variants' },
      { id: 'sunroof', name: 'Panoramic Sunroof', description: 'Double-sliding panoramic sunroof offering a spectacular sky view.', icon: '🌅', availableIn: 'Zeta+ and above' },
      { id: 'alloys', name: '17-inch Precision Cut Alloys', description: 'Bold and sporty dual-tone machined alloy wheels.', icon: '🛞', availableIn: 'Zeta and above' },
      { id: 'roof-rails', name: 'Silver Roof Rails', description: 'Integrated roof rails that complement the muscular stance.', icon: '🛶', availableIn: 'Zeta and above' },
    ],
  },
  {
    id: 'interior',
    name: 'Interior',
    icon: '🛋️',
    features: [
      { id: 'dual-tone', name: 'Bordeaux & Black Interior', description: 'Premium dual-tone dashboard layout with silver details and soft-touch synthetic leather.', icon: '🎨', availableIn: 'Zeta & Alpha variants' },
      { id: 'leather-seats', name: 'Premium Leatherette Seats', description: 'Class-leading seat upholstery with detailed stitching.', icon: '🪑', availableIn: 'Alpha & Alpha+ variants' },
      { id: 'ambient', name: 'Ambient Lighting', description: 'Subtle warm lighting on door trims and dashboard console.', icon: '🌃', availableIn: 'Alpha & Alpha+ variants' },
      { id: 'recline', name: 'Reclining Rear Seats', description: 'Adjustable rear seat backrest angle for enhanced long-drive comfort.', icon: '🛋️', availableIn: 'All variants' },
    ],
  },
  {
    id: 'technology',
    name: 'Technology',
    icon: '📱',
    features: [
      { id: 'infotainment', name: '9-inch HD SmartPlay Pro+', description: 'Large high-definition touchscreen with voice commands and premium audio system.', icon: '📺', availableIn: 'Zeta and above' },
      { id: 'wireless-cp-aa', name: 'Wireless Apple CarPlay & Android Auto', description: 'Seamless wireless navigation, calls, and audio connection.', icon: '📶', availableIn: 'Delta and above' },
      { id: 'hud', name: 'Head-Up Display (HUD)', description: 'Pop-up HUD showing speed, navigation alerts, and energy details without taking eyes off the road.', icon: '🔮', availableIn: 'Alpha / Alpha+ variants' },
      { id: 'suzuki-connect', name: 'Suzuki Connect', description: 'Over 40+ connected features including remote engine start/stop, vehicle tracking, and geo-fencing.', icon: '🛰️', availableIn: 'Delta and above' },
      { id: 'arkamys', name: 'Arkamys Premium Sound', description: 'Expertly tuned audio processing with 4 speakers and 2 tweeters.', icon: '🔊', availableIn: 'Zeta and above' },
    ],
  },
  {
    id: 'comfort',
    name: 'Comfort & Convenience',
    icon: '💆',
    features: [
      { id: 'ventilated-seats', name: 'Ventilated Front Seats', description: 'Cooled front driver and passenger seats for hot summer comfort.', icon: '💨', availableIn: 'Alpha+ / Strong Hybrid Zeta+' },
      { id: 'climate-control', name: 'Auto Climate Control', description: 'Automatic temperature controller with dedicated rear AC vents.', icon: '❄️', availableIn: 'All variants' },
      { id: 'wireless-charger', name: 'Wireless Charging Dock', description: 'Convenient cordless smartphone charger on the center console.', icon: '⚡', availableIn: 'Zeta and above' },
      { id: 'paddle-shifters', name: 'Paddle Shifters', description: 'Fingertip manual gear control on the steering wheel.', icon: '🏎️', availableIn: '6AT & e-CVT variants' },
      { id: 'cruise-control', name: 'Cruise Control', description: 'Enables driver to set a constant speed on highways.', icon: '🚢', availableIn: 'Delta and above' },
      { id: 'push-start', name: 'Smart Keyless Entry & Push Button Start', description: 'Keyless lock/unlock and engine ignition.', icon: '🔑', availableIn: 'All variants' },
    ],
  },
];
