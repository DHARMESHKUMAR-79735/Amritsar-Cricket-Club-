import type { HeroBanner, Product, SiteContent } from '../types/store';

export const STORAGE_KEY = 'acc_storefront_v1';
export const CONTENT_STORAGE_KEY = 'acc_storefront_content_v1';
export const APPEARANCE_STORAGE_KEY = 'acc_appearance_v1';
export const REVIEWS_STORAGE_KEY = 'acc_reviews_v1';
export const VISITS_STORAGE_KEY = 'acc_visits_v3';
export const MAX_TOP_5 = 5;
export const DEFAULT_ADMIN_PIN = '1313';
export const MAX_UPLOAD_BYTES = 1_500_000;

export const SHOP = {
  name: 'Amritsar Cricket Club',
  shortName: 'ACC',
  phoneDisplay: '09069191313',
  phoneFormatted: '09069191313',
  phoneRaw: '919069191313',
  telHref: 'tel:09069191313',
  address:
    '13, Grand Trunk Rd, near Alpha One Mall, Rana Garden Colony, Maqbool Pura, Amritsar, Punjab 143006',
  city: 'Maqbool Pura, Amritsar',
  hours: 'Mon-Sun 10:00 AM - 9:30 PM',
  hoursShort: 'Mon-Sun 10:00 AM - 9:30 PM',
  mapsQuery:
    'https://www.google.com/maps/dir/?api=1&destination=13+Grand+Trunk+Rd+Maqbool+Pura+Amritsar+Punjab+143006',
  mapsEmbed:
    'https://www.google.com/maps?q=13+Grand+Trunk+Rd+Maqbool+Pura+Amritsar+Punjab+143006&output=embed',
  reviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJ6bDeJdB9GTkRG537uSg6L8E',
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

export const GALLERY_PHOTOS = [
  {
    id: 'gal-1',
    src: IMAGES.hero,
    title: 'Match-Ready Timber Bench',
    caption: 'Hand-selected Kashmir willow bat, stitched match ball, and pro batting gloves.',
    category: 'Pro Shop',
  },
  {
    id: 'gal-2',
    src: IMAGES.bat,
    title: 'Kashmir Willow Players Edition',
    caption: 'Straight grain profile with thick curved edges and oiled cane handle.',
    category: 'Bats',
  },
  {
    id: 'gal-3',
    src: IMAGES.gloves,
    title: 'Split-Finger Batting Gloves',
    caption: 'Breathable perforated leather palms with high-density knuckle padding.',
    category: 'Gloves',
  },
  {
    id: 'gal-4',
    src: IMAGES.pads,
    title: 'Lightweight Leg Guards',
    caption: 'Sculpted three-piece knee roll with reinforced brass strap hardware.',
    category: 'Pads',
  },
  {
    id: 'gal-5',
    src: IMAGES.helmet,
    title: 'Titanium Grille Helmet',
    caption: 'Matte impact-absorbing shell with adjustable micro-dial fit system.',
    category: 'Helmets',
  },
  {
    id: 'gal-6',
    src: IMAGES.kitBag,
    title: 'Wheeled Kit Bag & Match Balls',
    caption: 'Rugged duffle with padded bat sleeve, red leather balls, and replacement grips.',
    category: 'Accessories',
  },
] as const;

export const STOCKED_BRANDS = [
  { name: 'SS', note: 'Willow Bats & Kits' },
  { name: 'SG', note: 'Gloves, Balls & Gear' },
  { name: 'MRF', note: 'Bats & Leg Guards' },
  { name: 'Kookaburra', note: 'Kit Bags & Balls' },
  { name: 'Shrey', note: 'Titanium Helmets' },
] as const;

export const DEFAULT_HERO_BANNER: HeroBanner = {
  headline: 'Match-Ready Gear for Amritsar Cricketers',
  offer: 'Flat 10% off on Full Kit Combos · Walk-in Bat Knocking',
};

export const DEFAULT_SITE_CONTENT: SiteContent = {
  hero: DEFAULT_HERO_BANNER,
  about: {
    heading: 'About Amritsar Cricket Club',
    body: 'Located right off Grand Trunk Road near Alpha One Mall in Maqbool Pura, Amritsar Cricket Club (ACC) supplies match-ready cricket bats, protective gear, and complete kit bags for club players, academies, and weekend cricketers across Amritsar and Punjab. Every bat is checked for balance, grain, and sweet-spot ping before it reaches your hands.',
    callout: 'Walk in any day from 10:00 AM to 9:30 PM for complimentary bat inspection, grip fitting, and genuine in-store pricing.',
  },
  offers: {
    heading: 'Special Offers',
    subheading: 'In-store value deals available daily on Grand Trunk Road.',
    items: [
      {
        id: 'offer-1',
        title: 'Full Kit Combo Savings',
        highlight: 'Flat 10% Off',
        description: 'Pair any willow bat with gloves, pads, helmet, and a wheeled kit bag for instant combo pricing.',
        enquiryText: 'Sat Sri Akal Ji! I want to enquire about the Flat 10% Off Full Kit Combo offer.',
      },
      {
        id: 'offer-2',
        title: 'Bat Knocking & Oiling',
        highlight: 'Walk-in Service',
        description: 'Pick up a new Kashmir or English willow bat and get grip fitting, oiling, and knocking guidance in store.',
        enquiryText: 'Sat Sri Akal Ji! I want to ask about walk-in bat knocking and oiling service.',
      },
      {
        id: 'offer-3',
        title: 'Team & Academy Orders',
        highlight: 'Bulk Rates',
        description: 'Equipping a local tournament squad or school team? Get special bundled rates on match balls and kits.',
        enquiryText: 'Sat Sri Akal Ji! I need bulk pricing for a cricket team / academy order.',
      },
    ],
  },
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
