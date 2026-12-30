export type Category = 'Bats' | 'Gloves' | 'Pads' | 'Helmets' | 'Accessories';

export type CategoryFilter = 'All' | Category;

export interface ProductSlide {
  src: string;
  objectPosition?: string;
  scale?: number;
  label?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  brand: string;
  priceInr: number;
  description: string;
  specs?: string[];
  images: string[];
  slides?: ProductSlide[];
  isTop5: boolean;
}

export interface HeroBanner {
  headline: string;
  offer: string;
}

export interface AboutContent {
  heading: string;
  body: string;
  callout: string;
}

export interface OfferItem {
  id: string;
  title: string;
  highlight: string;
  description: string;
  enquiryText: string;
}

export interface OffersContent {
  heading: string;
  subheading: string;
  items: OfferItem[];
}

export interface SiteContent {
  hero: HeroBanner;
  about: AboutContent;
  offers: OffersContent;
}

export interface NewProductInput {
  name: string;
  brand: string;
  category: Category;
  priceInr: string;
  description?: string;
  imageUrl?: string;
}

export const CATEGORIES: readonly Category[] = [
  'Bats',
  'Gloves',
  'Pads',
  'Helmets',
  'Accessories',
] as const;

export const CATEGORY_FILTERS: readonly CategoryFilter[] = [
  'All',
  ...CATEGORIES,
] as const;
