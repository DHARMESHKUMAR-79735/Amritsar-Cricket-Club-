import type { HeroBanner, Product } from '../types/store';

export const STORAGE_KEY = 'acc_storefront_v1';
export const HERO_STORAGE_KEY = 'acc_storefront_hero_v1';
export const MAX_TOP_5 = 5;

export const SHOP = {
  name: 'Amritsar Cricket Club',
  shortName: 'ACC',
  studio: 'Callvex Studio',
  packageNote: 'Package ₹3,000',
  phoneDisplay: '090691 91313',
  phoneRaw: '919069191313',
  address:
    '13, Grand Trunk Rd, near Alpha One Mall, Rana Garden Colony, Maqbool Pura, Amritsar, Punjab 143006',
  city: 'Maqbool Pura, Amritsar',
  hours: 'Mon–Sun: 10:00 AM – 9:30 PM',
  mapsQuery:
    'https://www.google.com/maps/dir/?api=1&destination=Amritsar+Cricket+Club+Amritsar+Punjab',
  mapsEmbed:
    'https://www.google.com/maps?q=Maqbool+Pura+Amritsar+Punjab+143006&output=embed',
  instagramHandle: '@amritsar_cricket_club',
  instagramUrl: 'https://www.instagram.com/amritsar_cricket_club?fqnt=enJ6OGZseDZya3Jk',
} as const;

export const IMAGES = {
  hero: '/src/assets/images/hero_cricket_gear_1798548116418.jpg',
  bat: '/src/assets/images/product_cricket_bat_1798548117839.jpg',
  gloves: '/src/assets/images/product_batting_gloves_1798548117905.jpg',
  pads: '/src/assets/images/product_leg_guards_1798548116376.jpg',
  helmet: '/src/assets/images/product_cricket_helmet_1798548119603.jpg',
  kitBag: '/src/assets/images/product_kit_bag_1798548118326.jpg',
} as const;

export const IMAGE_PRESETS = [
  { label: 'Willow Cricket Bat', src: IMAGES.bat },
  { label: 'Batting Gloves', src: IMAGES.gloves },
  { label: 'Leg Guards (Pads)', src: IMAGES.pads },
  { label: 'Titanium Helmet', src: IMAGES.helmet },
  { label: 'Kit Bag & Balls', src: IMAGES.kitBag },
  { label: 'Pro Shop Table Set', src: IMAGES.hero },
] as const;

export const DEFAULT_HERO_BANNER: HeroBanner = {
  headline: 'Match-Ready Gear for Amritsar Cricketers',
  offer: 'Flat 10% off on Full Kit Combos · Walk-in Bat Knocking',
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'bat-1',
    name: 'Kashmir Willow Players Edition Bat',
    category: 'Bats',
    brand: 'SS',
    priceInr: 3499,
    description: 'Balanced sweet spot, thick edges, oiled & knocked.',
    specs: ['Grade A Kashmir willow', 'Full cane handle', 'Pre-oiled & machine knocked', 'Weight: 1180–1220g'],
    images: [IMAGES.bat],
    slides: [
      { src: IMAGES.bat, objectPosition: '50% 50%', scale: 1, label: 'Studio profile' },
      { src: IMAGES.bat, objectPosition: '46% 64%', scale: 1.48, label: 'Willow grain detail' },
    ],
    isTop5: true,
  },
  {
    id: 'gloves-1',
    name: 'Pro Batting Gloves',
    category: 'Gloves',
    brand: 'SG',
    priceInr: 1650,
    description: 'Split-finger protection with breathable palm ventilation.',
    specs: ['Split-finger flex joints', 'Perforated leather palm', 'High-density foam rolls', 'Towel-lined wristband'],
    images: [IMAGES.gloves],
    slides: [
      { src: IMAGES.gloves, objectPosition: '50% 50%', scale: 1, label: 'Palm & knuckle view' },
      { src: IMAGES.gloves, objectPosition: '68% 46%', scale: 1.45, label: 'Split-finger detail' },
    ],
    isTop5: true,
  },
  {
    id: 'pads-1',
    name: 'Lightweight Leg Guards',
    category: 'Pads',
    brand: 'MRF',
    priceInr: 2299,
    description: 'High-density foam shin bolster for fast footwork.',
    specs: ['Three-piece knee roll', 'Multi-layered shin bolster', 'Wide hook-and-loop straps', 'Brass rivet reinforcement'],
    images: [IMAGES.pads],
    slides: [
      { src: IMAGES.pads, objectPosition: '50% 45%', scale: 1, label: 'Front protection view' },
      { src: IMAGES.pads, objectPosition: '50% 28%', scale: 1.38, label: 'Knee roll detail' },
    ],
    isTop5: true,
  },
  {
    id: 'helmet-1',
    name: 'Titanium Grille Cricket Helmet',
    category: 'Helmets',
    brand: 'Shrey',
    priceInr: 2899,
    description: 'Adjustable dial fit with impact-absorbing shell.',
    specs: ['Brushed titanium face grille', 'Rear micro-dial adjustment', 'Dual-density EPS liner', 'Breathable air vents'],
    images: [IMAGES.helmet],
    slides: [
      { src: IMAGES.helmet, objectPosition: '50% 50%', scale: 1, label: 'Three-quarter profile' },
      { src: IMAGES.helmet, objectPosition: '32% 68%', scale: 1.35, label: 'Grille & jaw guard' },
    ],
    isTop5: true,
  },
  {
    id: 'acc-1',
    name: 'Kit Bag + Leather Ball Combo',
    category: 'Accessories',
    brand: 'Kookaburra',
    priceInr: 4199,
    description: 'Wheeled duffle with bat sleeve, grips, and match balls.',
    specs: ['Heavy-duty wheeled canvas', 'Dedicated padded bat sleeve', '2 stitched red leather balls', '2 replacement bat grips'],
    images: [IMAGES.kitBag],
    slides: [
      { src: IMAGES.kitBag, objectPosition: '50% 50%', scale: 1, label: 'Full combo set' },
      { src: IMAGES.kitBag, objectPosition: '76% 80%', scale: 1.45, label: 'Match balls & grips' },
    ],
    isTop5: true,
  },
  {
    id: 'acc-2',
    name: 'Complete Batting Starter Kit',
    category: 'Accessories',
    brand: 'SS',
    priceInr: 4999,
    description: 'Knocked willow bat, leather match ball, and club gloves bundled together.',
    specs: ['Kashmir willow bat included', '4-piece stitched match ball', 'Cushioned club batting gloves', 'Complimentary walk-in knocking'],
    images: [IMAGES.hero],
    slides: [
      { src: IMAGES.hero, objectPosition: '56% 52%', scale: 1, label: 'Bench bundle view' },
      { src: IMAGES.hero, objectPosition: '66% 50%', scale: 1.32, label: 'Match ball & seam' },
    ],
    isTop5: false,
  },
];
