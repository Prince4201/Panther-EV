import { query, pool } from '../config/pg.js';
import { revalidateSite } from '../lib/revalidate.js';

const updates = [
  {
    slug: 'panther-xl-plus',
    price: 165000,
    description: 'Engineered for high-mileage commercial city & semi-urban routes, featuring a robotic-welded tubular chassis, high-torque BLDC motor, and extended-range battery options.',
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
    price: 148000,
    description: 'India’s trusted everyday passenger carrier combining low running costs, durable suspension, and easy spare-part availability for maximum daily earnings.',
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
    price: 155000,
    description: 'Designed with cushioned ergonomic seating, wide cabin legroom, LED headlamps, and weather-resistant roof canopy for superior passenger comfort.',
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
    price: 175000,
    description: 'Our top-tier passenger model featuring digital instrument cluster, alloy wheels, FM/USB infotainment, heavy-duty front fork, and premium LFP battery support.',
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
    price: 162000,
    description: 'Purpose-built for e-commerce deliveries, FMCG distribution, and local wholesale transport with a reinforced steel cargo deck and low per-km running cost.',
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
    price: 172000,
    description: 'Engineered for heavy industrial, agricultural, and municipal loads with a high-torque differential gearbox, extra-wide cargo tray, and heavy-gauge axle.',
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

async function run() {
  for (const u of updates) {
    const { rows } = await query(
      `UPDATE products
       SET price = $1, description = $2, specs = $3, updated_at = NOW()
       WHERE slug = $4
       RETURNING slug, name, price`,
      [u.price, u.description, JSON.stringify(u.specs), u.slug]
    );
    console.log('Updated:', rows[0] || `${u.slug} (not found)`);
  }
  const live = await revalidateSite('catalog');
  console.log('Revalidated frontend catalog:', live);
  await pool.end();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
