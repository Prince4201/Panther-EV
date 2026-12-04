import type { Category, Product } from '@/types/product';

// Fallback copy of the vehicles (see the note on `categories` below).
const img = (file: string) => `/vehicles/${file}.png`;

export const products: Product[] = [
  {
    slug: 'panther-xl-plus',
    name: 'Panther XL Plus',
    category: 'passenger',
    tag: 'Heavy Duty',
    price: 165000,
    summary: 'Heavy-duty passenger e-rickshaw, the top of the XL line.',
    description: 'Engineered for high-mileage commercial city & semi-urban routes, featuring a robotic-welded tubular chassis, high-torque BLDC motor, and extended-range battery options.',
    image: img('panther-xl-plus'),
    specs: [
      { label: 'Range', value: '130–145 km / charge' },
      { label: 'Battery', value: '48V 135Ah Lead-Acid / 100Ah Li-Ion (LFP)' },
      { label: 'Motor', value: '1200W Heavy-Duty BLDC' },
      { label: 'Payload', value: 'Driver + 4 Passengers (380 kg)' },
      { label: 'Charging', value: '3.5–4.5 hrs (Li-Ion) / 7–8 hrs (Lead-Acid)' },
      { label: 'Top Speed', value: '25 km/h (ICAT Approved)' },
      { label: 'Brakes', value: 'Front Hydraulic Disc + Rear Drum' },
      { label: 'Suspension', value: 'Telescopic Hydraulic Front / Heavy Leaf Spring Rear' },
      { label: 'Chassis', value: 'Heavy-Gauge Tubular Steel (Robotic Welded)' },
      { label: 'Warranty', value: '3 Years Vehicle / 3 Years Li-Ion Battery' },
    ],
  },
  {
    slug: 'panther-xl',
    name: 'Panther XL',
    category: 'passenger',
    tag: 'Popular',
    price: 148000,
    summary: 'Popular passenger e-rickshaw built for daily city routes.',
    description: 'India’s trusted everyday passenger carrier combining low running costs, durable suspension, and easy spare-part availability for maximum daily earnings.',
    image: img('panther-xl'),
    specs: [
      { label: 'Range', value: '110–125 km / charge' },
      { label: 'Battery', value: '48V 130Ah Lead-Acid / 80Ah Li-Ion' },
      { label: 'Motor', value: '1000W High-Efficiency BLDC' },
      { label: 'Payload', value: 'Driver + 4 Passengers (350 kg)' },
      { label: 'Charging', value: '4–5 hrs (Li-Ion) / 7–8 hrs (Lead-Acid)' },
      { label: 'Top Speed', value: '25 km/h (ICAT Approved)' },
      { label: 'Brakes', value: 'Hydraulic Drum (Front & Rear)' },
      { label: 'Suspension', value: 'Telescopic Hydraulic Front / Leaf Spring Rear' },
      { label: 'Chassis', value: 'Reinforced Mild Steel Tubular Frame' },
      { label: 'Warranty', value: '2 Years Vehicle / 3 Years Li-Ion Battery' },
    ],
  },
  {
    slug: 'panther-deluxe',
    name: 'Panther Deluxe',
    category: 'passenger',
    tag: 'Comfort',
    price: 155000,
    summary: 'Comfort-focused passenger e-rickshaw with low-maintenance design.',
    description: 'Designed with cushioned ergonomic seating, wide cabin legroom, LED headlamps, and weather-resistant roof canopy for superior passenger comfort.',
    image: img('panther-deluxe'),
    specs: [
      { label: 'Range', value: '115–130 km / charge' },
      { label: 'Battery', value: '48V 135Ah Lead-Acid / 90Ah Li-Ion' },
      { label: 'Motor', value: '1100W Smooth-Drive BLDC' },
      { label: 'Payload', value: 'Driver + 4 Passengers (360 kg)' },
      { label: 'Charging', value: '4–5 hrs (Li-Ion) / 7–8 hrs (Lead-Acid)' },
      { label: 'Top Speed', value: '25 km/h (ICAT Approved)' },
      { label: 'Brakes', value: 'Hydraulic Drum with Regenerative Cut-off' },
      { label: 'Suspension', value: 'Dual Shocker Front / Comfort Leaf Spring Rear' },
      { label: 'Chassis', value: 'Anti-Corrosion Coated Tubular Steel' },
      { label: 'Warranty', value: '2.5 Years Vehicle / 3 Years Li-Ion Battery' },
    ],
  },
  {
    slug: 'panther-super-deluxe',
    name: 'Panther Super Deluxe',
    category: 'passenger',
    tag: 'Flagship',
    price: 175000,
    summary: 'Flagship passenger e-rickshaw in the Panther range.',
    description: 'Our top-tier passenger model featuring digital instrument cluster, alloy wheels, FM/USB infotainment, heavy-duty front fork, and premium LFP battery support.',
    image: img('panther-super-deluxe'),
    specs: [
      { label: 'Range', value: '140–155 km / charge' },
      { label: 'Battery', value: '48V 105Ah Li-Ion (LFP) / 140Ah Lead-Acid' },
      { label: 'Motor', value: '1200W High-Torque BLDC (Waterproof IP65)' },
      { label: 'Payload', value: 'Driver + 4 Passengers + Luggage (400 kg)' },
      { label: 'Charging', value: '3–4 hrs Fast Charge (Li-Ion)' },
      { label: 'Top Speed', value: '25 km/h (ICAT Approved)' },
      { label: 'Brakes', value: 'Front Hydraulic Disc + Rear Drum + E-ABS' },
      { label: 'Suspension', value: 'Heavy-Duty Hydraulic Telescopic + Coil/Leaf Rear' },
      { label: 'Chassis', value: 'Robotic-Welded High-Tensile Steel' },
      { label: 'Warranty', value: '3 Years Comprehensive + 3 Years Battery' },
    ],
  },
  {
    slug: 'panther-xl-cargo',
    name: 'Panther XL Cargo',
    category: 'cargo',
    tag: 'Logistics',
    price: 162000,
    summary: 'Cargo e-rickshaw for logistics and last-mile delivery.',
    description: 'Purpose-built for e-commerce deliveries, FMCG distribution, and local wholesale transport with a reinforced steel cargo deck and low per-km running cost.',
    image: img('panther-xl-cargo'),
    specs: [
      { label: 'Range', value: '105–120 km / charge (Loaded)' },
      { label: 'Battery', value: '48V 135Ah Lead-Acid / 100Ah Li-Ion' },
      { label: 'Motor', value: '1200W High-Torque Cargo BLDC' },
      { label: 'Payload', value: '450 kg Commercial Freight' },
      { label: 'Charging', value: '4–5 hrs (Li-Ion) / 8 hrs (Lead-Acid)' },
      { label: 'Top Speed', value: '25 km/h (ICAT Approved)' },
      { label: 'Brakes', value: 'Heavy-Duty Hydraulic Drum (Front & Rear)' },
      { label: 'Suspension', value: 'Reinforced Multi-Leaf Spring Rear' },
      { label: 'Chassis', value: 'Heavy-Duty Ribbed Steel Cargo Bed' },
      { label: 'Warranty', value: '3 Years Chassis & Motor' },
    ],
  },
  {
    slug: 'panther-cargo',
    name: 'Panther Cargo',
    category: 'cargo',
    tag: 'Max Payload',
    price: 172000,
    summary: 'Heavy-duty cargo e-rickshaw built for maximum payload.',
    description: 'Engineered for heavy industrial, agricultural, and municipal loads with a high-torque differential gearbox, extra-wide cargo tray, and heavy-gauge axle.',
    image: img('panther-cargo'),
    specs: [
      { label: 'Range', value: '110–130 km / charge (Loaded)' },
      { label: 'Battery', value: '48V 150Ah Lead-Acid / 110Ah Li-Ion (LFP)' },
      { label: 'Motor', value: '1500W Heavy-Duty Differential BLDC' },
      { label: 'Payload', value: '500–550 kg Max Freight' },
      { label: 'Charging', value: '4–5 hrs (Li-Ion) / 8–9 hrs (Lead-Acid)' },
      { label: 'Top Speed', value: '25 km/h (ICAT Approved)' },
      { label: 'Brakes', value: 'Dual Hydraulic Drum with Parking Lock' },
      { label: 'Suspension', value: 'Extra-Heavy Dual Leaf Spring + Shock Absorber' },
      { label: 'Chassis', value: '4mm Reinforced Box-Section Steel Frame' },
      { label: 'Warranty', value: '3 Years Chassis & Motor' },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const SPEC_FALLBACK = 'Contact Panther for details';

// Fallback only. The live list of categories and vehicles comes from the database (lib/catalog.ts);
// these are shown when the API cannot be reached, so the site is never empty.
export const categories: Category[] = [
  { slug: 'passenger-e-rickshaw', key: 'passenger', title: 'Passenger e-rickshaw', intro: 'Comfortable, dependable electric rickshaws for people-moving businesses.', active: true },
  { slug: 'cargo-e-rickshaw', key: 'cargo', title: 'Cargo e-rickshaw', intro: 'Heavy-duty electric rickshaws for logistics and last-mile delivery.', active: true },
];

// Statements Panther publishes about its range as a whole (not model-specific). Model-level specs come from the CMS later.
export const rangeFeatures = [
  { title: 'Heavy-duty chassis', body: 'Built for any terrain or heavy load.' },
  { title: 'Advanced suspension', body: 'Designed for the toughest Indian roads.' },
  { title: 'High-density Li-Ion technology', body: 'Introduced in 2022 for longer battery life cycles.' },
  { title: 'Low maintenance', body: 'Designed to minimise service needs and costs, so the vehicle stays on the road longer.' },
  { title: 'Optimised efficiency', body: 'Tuned for maximum range and profitability.' },
];
