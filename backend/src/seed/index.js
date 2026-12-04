import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { query, pool } from '../config/pg.js';
import { getSettings } from '../models/Settings.js';
import { runMigrations } from './migrate.js';

const slides = [
  { title: 'Panther XL Plus', subtitle: 'Built for every journey.', image: '/hero/panther-xl-plus.png', imageAlt: 'Blue Panther XL Plus electric rickshaw', button1Url: '/vehicles/panther-xl-plus' },
  { title: 'Panther XL', subtitle: 'Power. Comfort. Reliability.', image: '/hero/panther-xl.png', imageAlt: 'Red Panther XL electric rickshaw with roof carrier', button1Url: '/vehicles/panther-xl' },
  { title: 'Panther Super Deluxe', subtitle: 'Redefining everyday mobility.', image: '/hero/panther-super-deluxe.png', imageAlt: 'Yellow Panther Super Deluxe electric rickshaw', button1Url: '/vehicles/panther-super-deluxe' },
  { title: 'Panther E-Rickshaw', subtitle: 'Smart mobility for a changing world.', image: '/hero/panther-e-rickshaw.png', imageAlt: 'Grey Panther Deluxe electric rickshaw', button1Url: '/vehicles' },
].map((s, i) => ({
  fit: 'contain',
  textColor: 'light',
  textAlign: 'left',
  overlay: 0,
  bgColor: '#14151A',
  active: true,
  duration: null,
  order: i + 1,
  description: '',
  button1Text: 'Explore Vehicle',
  ...s,
}));

await runMigrations();

if (!env.adminEmail || !env.adminPassword) {
  console.warn('ADMIN_EMAIL / ADMIN_PASSWORD not set: skipping admin creation.');
} else {
  const { rows } = await query('SELECT id FROM admins WHERE LOWER(email) = LOWER($1)', [env.adminEmail]);
  if (rows.length > 0) {
    console.log('Admin already exists: password left unchanged.');
  } else {
    const hash = await bcrypt.hash(env.adminPassword, 12);
    await query(
      `INSERT INTO admins (name, email, password_hash, role, must_change_password)
       VALUES ('Panther Super Admin', $1, $2, 'super_admin', $3)`,
      [env.adminEmail.toLowerCase(), hash, env.isProd]
    );
    console.log(`Admin created for ${env.adminEmail}`);
  }
}

// Vehicles
const img = (f) => `/vehicles/${f}.png`;
const vehicles = [
  {
    slug: 'panther-xl-plus', name: 'Panther XL Plus', category: 'passenger', tag: 'Heavy Duty', price: 165000,
    summary: 'Heavy-duty passenger e-rickshaw, the top of the XL line.',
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
    slug: 'panther-xl', name: 'Panther XL', category: 'passenger', tag: 'Popular', price: 148000,
    summary: 'Popular passenger e-rickshaw built for daily city routes.',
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
    slug: 'panther-deluxe', name: 'Panther Deluxe', category: 'passenger', tag: 'Comfort', price: 155000,
    summary: 'Comfort-focused passenger e-rickshaw with low-maintenance design.',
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
    slug: 'panther-super-deluxe', name: 'Panther Super Deluxe', category: 'passenger', tag: 'Flagship', price: 175000,
    summary: 'Flagship passenger e-rickshaw in the Panther range.',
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
    slug: 'panther-xl-cargo', name: 'Panther XL Cargo', category: 'cargo', tag: 'Logistics', price: 162000,
    summary: 'Cargo e-rickshaw for logistics and last-mile delivery.',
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
    slug: 'panther-cargo', name: 'Panther Cargo', category: 'cargo', tag: 'Max Payload', price: 172000,
    summary: 'Heavy-duty cargo e-rickshaw built for maximum payload.',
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
].map((v, i) => ({
  ...v,
  image: img(v.slug),
  order: i + 1,
  active: true,
}));

const prodCount = await query('SELECT count(*)::int AS c FROM products');
if (prodCount.rows[0].c === 0) {
  for (const v of vehicles) {
    await query(
      `INSERT INTO products (slug, name, category, tag, summary, description, image, price, "order", active, specs)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
      [v.slug, v.name, v.category, v.tag, v.summary, v.description, v.image, v.price, v.order, v.active, JSON.stringify(v.specs)]
    );
  }
  console.log('Seeded 6 vehicles');
} else {
  console.log('Vehicles already exist: skipped');
}

await getSettings();
const heroCount = await query('SELECT count(*)::int AS c FROM hero_slides');
if (heroCount.rows[0].c === 0) {
  for (const s of slides) {
    await query(
      `INSERT INTO hero_slides (
        title, subtitle, description, image, image_alt, fit, bg_color,
        text_color, text_align, overlay, button1_text, button1_url, "order", active
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`,
      [
        s.title, s.subtitle, s.description, s.image, s.imageAlt, s.fit, s.bgColor,
        s.textColor, s.textAlign, s.overlay, s.button1Text, s.button1Url, s.order, s.active,
      ]
    );
  }
  console.log('Seeded 4 hero banners');
} else {
  console.log('Hero banners already exist: skipped');
}

await pool.end();
