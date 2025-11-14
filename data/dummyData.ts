import { Strain, Merchandise, Retailer, TimelineEvent } from '../types';

export const dummyStrains: Strain[] = [
  {
    id: 1,
    name: 'Cosmic Haze',
    type: 'Sativa',
    description: 'An uplifting and energetic sativa, perfect for creative pursuits and daytime focus. Features a citrusy aroma with hints of pine.',
    imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/cozmichaze.png',
    terpenes: [
      { name: 'Limonene', iconColor: "text-yellow-400" },
      { name: 'Pinene', iconColor: "text-green-400" },
    ],
    effects: ['Energetic', 'Focused', 'Creative', 'Uplifted'],
  },
  {
    id: 2,
    name: 'Nebula Nectar',
    type: 'Indica',
    description: 'A deeply relaxing indica designed for unwinding after a long day. Its sweet, earthy notes promote tranquility and restful sleep.',
    imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/nebulanectar.png',
    terpenes: [
      { name: 'Myrcene', iconColor: "text-purple-400" },
      { name: 'Caryophyllene', iconColor: "text-red-400" },
    ],
    effects: ['Relaxed', 'Sleepy', 'Calm', 'Happy'],
  },
  {
    id: 3,
    name: 'Galactic Fusion',
    type: 'Hybrid',
    description: 'A perfectly balanced hybrid that offers the best of both worlds. It starts with a cerebral rush, gently easing into full-body relaxation.',
    imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/galacticfusion.png',
    terpenes: [
      { name: 'Linalool', iconColor: "text-indigo-400" },
      { name: 'Humulene', iconColor: "text-blue-400" },
    ],
    effects: ['Balanced', 'Euphoric', 'Relaxed', 'Happy'],
  },
    {
    id: 4,
    name: 'Solar Flare',
    type: 'Sativa',
    description: 'A potent sativa that ignites creativity and conversation. Known for its tangy, tropical fruit flavor profile.',
    imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/cozmichaze.png',
    terpenes: [
      { name: 'Terpinolene', iconColor: "text-orange-400" },
      { name: 'Limonene', iconColor: "text-yellow-400" },
    ],
    effects: ['Giggly', 'Talkative', 'Creative', 'Energetic'],
  },
];

export const dummyMerchandise: Merchandise[] = [
    { id: 1, name: 'EXOTICUS Signature Hoodie', price: 75.00, imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/M.hoodie.png', category: 'Apparel' },
    { id: 2, name: 'EXOTICUS Beanie', price: 25.00, imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/m.benie.png', category: 'Apparel' },
    { id: 3, name: 'Artisan Glass Pipe', price: 120.00, imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/m.artisan.png', category: 'Accessories' },
    { id: 4, name: 'Premium Grinder', price: 45.00, imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/m.grinder.png', category: 'Accessories' },
    { id: 5, name: 'EXOTICUS Snapback Cap', price: 35.00, imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/m.snap.png', category: 'Apparel' },
    { id: 6, name: 'Rolling Tray Set', price: 55.00, imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/m.rolingtray.png', category: 'Accessories' },
];

export const dummyRetailers: Retailer[] = [
    { id: 1, name: 'Green Haven Dispensary', address: '123 Flora St', city: 'Metropolis', phone: '555-123-4567', imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/greenhaven.png' },
    { id: 2, name: 'The Herbalist Collective', address: '456 Oak Ave', city: 'Star City', phone: '555-987-6543', imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/herbaliscolective.png' },
    { id: 3, name: 'Cloud Nine Cannabis', address: '789 Pine Ln', city: 'Coast City', phone: '555-246-8135', imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/cloudnine.png' },
    { id: 4, name: 'Elevated Experience', address: '101 High Rd', city: 'Metropolis', phone: '555-369-2580', imageUrl: 'https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/elevated.png' },
];

export const dummyTimeline: TimelineEvent[] = [
    { year: '2018', title: 'The Genesis', description: 'EXOTICUS was founded by a small group of passionate cultivators with a shared vision: to grow the highest quality cannabis through sustainable and innovative methods.', imageUrl: 'https://picsum.photos/seed/story1/1200/800' },
    { year: '2020', title: 'State-of-the-Art Facility', description: 'We opened our cutting-edge, eco-friendly cultivation facility, designed for precision control over every aspect of the growing environment.', imageUrl: 'https://picsum.photos/seed/story2/1200/800' },
    { year: '2022', title: 'First Harvest', description: 'Our first official harvest, featuring our signature strains Cosmic Haze and Nebula Nectar, hits the shelves and receives critical acclaim.', imageUrl: 'https://picsum.photos/seed/story3/1200/800' },
    { year: '2024', title: 'Expanding Horizons', description: 'EXOTICUS expands its reach, partnering with premier dispensaries and launching a line of exclusive merchandise for our dedicated community.', imageUrl: 'https://picsum.photos/seed/story4/1200/800' },
];