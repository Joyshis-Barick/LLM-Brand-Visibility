export interface MaintenanceScheduleItem {
  serviceNo: string;
  kms: string;
  months: number;
  type: 'Free' | 'Paid';
  cost: number;
  details: string;
}

export interface OwnershipData {
  serviceInterval: string;
  standardWarranty: string;
  extendedWarranty: string;
  hybridBatteryWarranty: string;
  avgPaidServiceCost: string;
  fiveYearMaintenanceEstimate: string;
  cngAdditionalCost: string;
  insuranceFirstYearEst: string;
  rsaNumber: string;
  rsaServices: string[];
  resaleValueRating: string;
  maintenanceSchedule: MaintenanceScheduleItem[];
}

export const ownershipData: OwnershipData = {
  serviceInterval: 'Every 10,000 km or 12 Months (whichever comes first)',
  standardWarranty: '2 Years / 40,000 km (Upgraded to 3 Years / 1,00,000 km in select schemes)',
  extendedWarranty: 'Up to 6 Years / 1,60,000 km (Solitaire, Platinum, and Royal Platinum packages)',
  hybridBatteryWarranty: '8 Years / 1,60,000 km (Strong Hybrid battery warranty)',
  avgPaidServiceCost: '₹3,500 – ₹6,500 per service',
  fiveYearMaintenanceEstimate: '₹25,000 – ₹26,000 (Petrol/Hybrid variants)',
  cngAdditionalCost: '₹500 – ₹1,000 extra per year for CNG compliance tests',
  insuranceFirstYearEst: '₹25,000 – ₹45,000 depending on variant, IDV, and location',
  rsaNumber: '1800-102-1800 (Maruti Suzuki NEXA Support)',
  rsaServices: [
    '24/7 emergency towing support to nearest NEXA workshop',
    'On-site minor mechanical or electrical breakdown repairs',
    'Emergency battery jumpstart',
    'Flat tyre change with spare wheel',
    'Emergency fuel delivery (up to 5 litres)',
    'Locked-out/lost key assistance',
  ],
  resaleValueRating: 'Excellent (Maruti Suzuki vehicles have the highest resale retention value in India)',
  maintenanceSchedule: [
    { serviceNo: '1st Service', kms: '1,000 km', months: 1, type: 'Free', cost: 0, details: 'General inspection, wash, fluid check, no parts replaced.' },
    { serviceNo: '2nd Service', kms: '5,000 km', months: 6, type: 'Free', cost: 0, details: 'Underbody check, fluid top-up, electrical checks.' },
    { serviceNo: '3rd Service', kms: '10,000 km', months: 12, type: 'Free', cost: 1500, details: 'Engine oil replacement, oil filter change, tire rotation.' },
    { serviceNo: '4th Service', kms: '20,000 km', months: 24, type: 'Paid', cost: 4200, details: 'Engine oil, cabin air filter, brake fluid replacement, alignment.' },
    { serviceNo: '5th Service', kms: '30,000 km', months: 36, type: 'Paid', cost: 3800, details: 'Engine oil, oil filter change, general check-up, spark plug check.' },
    { serviceNo: '6th Service', kms: '40,000 km', months: 48, type: 'Paid', cost: 5800, details: 'Major service: Engine oil, oil/air/fuel filters, spark plugs, coolant replacement.' },
    { serviceNo: '7th Service', kms: '50,000 km', months: 60, type: 'Paid', cost: 4500, details: 'Engine oil, oil filter, wheel alignment, general washing.' },
  ],
};
