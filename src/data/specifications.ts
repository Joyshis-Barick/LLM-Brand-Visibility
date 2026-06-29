export interface SpecItem {
  label: string;
  value: string;
}

export interface SpecCategory {
  id: string;
  label: string;
  icon: string;
  specs: SpecItem[];
}

export const specificationCategories: SpecCategory[] = [
  {
    id: 'engine',
    label: 'Engine & Performance',
    icon: '⚙️',
    specs: [
      { label: 'Engine Type (Mild Hybrid)', value: '1.5L K15C Smart Hybrid, 4-Cylinder, Inline, 16-Valve, DOHC' },
      { label: 'Displacement (Mild Hybrid)', value: '1462 cc' },
      { label: 'Max Power (Mild Hybrid)', value: '103 PS (76 kW) @ 6000 rpm' },
      { label: 'Max Torque (Mild Hybrid)', value: '136.8 Nm @ 4400 rpm' },
      { label: 'Engine Type (Strong Hybrid)', value: '1.5L M15D-FXE TNGA, 3-Cylinder, Inline, Atkinson Cycle' },
      { label: 'Displacement (Strong Hybrid)', value: '1490 cc' },
      { label: 'Max Power (Engine - Strong Hybrid)', value: '92.45 PS @ 5500 rpm' },
      { label: 'Max Torque (Engine - Strong Hybrid)', value: '122 Nm @ 4400–4800 rpm' },
      { label: 'Electric Motor Power / Torque', value: '80 PS (59.6 kW) / 141 Nm' },
      { label: 'Combined System Power', value: '115.56 PS (85 kW)' },
      { label: 'Bore × Stroke (Mild | Strong)', value: '74.0 mm × 85.0 mm | 80.5 mm × 97.6 mm' },
      { label: 'Compression Ratio (Mild | Strong)', value: '12.0:1 | 14.0:1' },
      { label: 'CNG Engine Power (Petrol Mode)', value: '103 PS @ 6000 rpm (136.8 Nm @ 4400 rpm)' },
      { label: 'CNG Engine Power (CNG Mode)', value: '87 PS (64 kW) @ 5500 rpm (121.5 Nm @ 4200 rpm)' },
      { label: 'Transmission Options', value: '5-Speed Manual, 6-Speed Automatic (Torque Converter), e-CVT (Strong Hybrid)' },
      { label: 'Drivetrain', value: 'Front Wheel Drive (FWD) / All-Wheel Drive (AWD - AllGrip Select)' },
    ],
  },
  {
    id: 'dimensions',
    label: 'Dimensions',
    icon: '📏',
    specs: [
      { label: 'Length', value: '4345 mm' },
      { label: 'Width', value: '1795 mm' },
      { label: 'Height', value: '1645 mm' },
      { label: 'Wheelbase', value: '2600 mm' },
      { label: 'Ground Clearance', value: '210 mm (Unladen)' },
      { label: 'Turning Radius', value: '5.4 metres' },
      { label: 'Kerb Weight', value: '1140 kg – 1285 kg' },
      { label: 'Gross Vehicle Weight', value: '1645 kg – 1755 kg' },
    ],
  },
  {
    id: 'capacity',
    label: 'Capacity',
    icon: '🛢️',
    specs: [
      { label: 'Seating Capacity', value: '5 Persons' },
      { label: 'Fuel Tank Capacity (Petrol/Hybrid)', value: '45 Litres' },
      { label: 'CNG Tank Capacity (Water Equivalent)', value: '60 Litres' },
      { label: 'Boot Space (Mild Hybrid & Petrol)', value: '373 Litres' },
      { label: 'Boot Space (Strong Hybrid)', value: '255 Litres (Reduced due to battery placement)' },
      { label: 'Boot Space (CNG Variant)', value: 'Reduced significantly due to CNG cylinder placement' },
    ],
  },
  {
    id: 'suspension',
    label: 'Suspension',
    icon: '🚙',
    specs: [
      { label: 'Front Suspension', value: 'MacPherson Strut with Coil Spring' },
      { label: 'Rear Suspension', value: 'Torsion Beam with Coil Spring' },
    ],
  },
  {
    id: 'brakes',
    label: 'Brakes',
    icon: '🛑',
    specs: [
      { label: 'Front Brakes', value: 'Ventilated Disc' },
      { label: 'Rear Brakes', value: 'Solid Disc (Standard across all variants)' },
    ],
  },
  {
    id: 'wheelsAndTyres',
    label: 'Wheels & Tyres',
    icon: '🛞',
    specs: [
      { label: 'Tyre Size (Sigma, Delta)', value: '215/60 R16 Steel Wheels' },
      { label: 'Tyre Size (Zeta, Alpha, Alpha+)', value: '215/60 R17 Alloy Wheels (Precision Cut on higher trims)' },
      { label: 'Spare Wheel Type', value: 'Full-size Steel Wheel (215/60 R16)' },
    ],
  },
];
