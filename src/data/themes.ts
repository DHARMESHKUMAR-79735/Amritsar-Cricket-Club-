export type ThemeKey =
  | 'emeraldTurf'
  | 'royalSapphire'
  | 'crimsonPavilion'
  | 'obsidianGold'
  | 'forestSand';

export type FontKey = 'inter' | 'poppins' | 'oswald' | 'playfair' | 'space';

export interface ThemePalette {
  key: ThemeKey;
  label: string;
  isLight: boolean;
  bg: string;
  card: string;
  cardAlt: string;
  headerBg: string;
  border: string;
  borderHover: string;
  primary: string;
  primaryInk: string;
  accent: string;
  accentInk: string;
  text: string;
  muted: string;
  subtle: string;
}

export const PREMIUM_THEMES: Record<ThemeKey, ThemePalette> = {
  emeraldTurf: {
    key: 'emeraldTurf',
    label: 'Emerald Turf',
    isLight: false,
    bg: '#07130e',
    card: '#0d2018',
    cardAlt: '#091812',
    headerBg: 'rgba(7, 19, 14, 0.94)',
    border: '#1c352a',
    borderHover: '#2b5241',
    primary: '#10b981',
    primaryInk: '#052218',
    accent: '#f5b942',
    accentInk: '#171204',
    text: '#f3f7f4',
    muted: '#a2b7ac',
    subtle: '#789284',
  },
  royalSapphire: {
    key: 'royalSapphire',
    label: 'Royal Sapphire',
    isLight: false,
    bg: '#071124',
    card: '#0e1d38',
    cardAlt: '#0a162b',
    headerBg: 'rgba(7, 17, 36, 0.94)',
    border: '#1f365f',
    borderHover: '#2d4e88',
    primary: '#38bdf8',
    primaryInk: '#041928',
    accent: '#eab308',
    accentInk: '#191303',
    text: '#f1f5f9',
    muted: '#9fb4d3',
    subtle: '#7590b8',
  },
  crimsonPavilion: {
    key: 'crimsonPavilion',
    label: 'Crimson Pavilion',
    isLight: false,
    bg: '#17090d',
    card: '#271017',
    cardAlt: '#1e0c11',
    headerBg: 'rgba(23, 9, 13, 0.94)',
    border: '#441f2a',
    borderHover: '#632e3e',
    primary: '#f43f5e',
    primaryInk: '#1e050a',
    accent: '#fbbf24',
    accentInk: '#1a1202',
    text: '#fdf2f4',
    muted: '#d1aeb7',
    subtle: '#a87d88',
  },
  obsidianGold: {
    key: 'obsidianGold',
    label: 'Obsidian Gold',
    isLight: false,
    bg: '#0e0e10',
    card: '#19191d',
    cardAlt: '#121215',
    headerBg: 'rgba(14, 14, 16, 0.94)',
    border: '#2d2d34',
    borderHover: '#454552',
    primary: '#d4af37',
    primaryInk: '#141004',
    accent: '#fde68a',
    accentInk: '#1a1403',
    text: '#fafafa',
    muted: '#b4b4be',
    subtle: '#8a8a96',
  },
  forestSand: {
    key: 'forestSand',
    label: 'Forest & Sand',
    isLight: true,
    bg: '#f5f3ef',
    card: '#ffffff',
    cardAlt: '#ece8df',
    headerBg: 'rgba(245, 243, 239, 0.94)',
    border: '#dcd6ca',
    borderHover: '#bfb6a5',
    primary: '#15803d',
    primaryInk: '#ffffff',
    accent: '#b45309',
    accentInk: '#ffffff',
    text: '#111827',
    muted: '#4b5563',
    subtle: '#6b7280',
  },
};

export interface FontOption {
  key: FontKey;
  label: string;
  displayCss: string;
  sansCss: string;
  sample: string;
}

export const PREMIUM_FONTS: Record<FontKey, FontOption> = {
  inter: {
    key: 'inter',
    label: '1. Inter',
    displayCss: "'Inter', system-ui, sans-serif",
    sansCss: "'Inter', system-ui, sans-serif",
    sample: 'Clean modern readability',
  },
  poppins: {
    key: 'poppins',
    label: '2. Poppins',
    displayCss: "'Poppins', system-ui, sans-serif",
    sansCss: "'Poppins', system-ui, sans-serif",
    sample: 'Bold geometric storefront',
  },
  oswald: {
    key: 'oswald',
    label: '3. Oswald',
    displayCss: "'Oswald', system-ui, sans-serif",
    sansCss: "'Inter', system-ui, sans-serif",
    sample: 'Athletic stadium headlines',
  },
  playfair: {
    key: 'playfair',
    label: '4. Playfair Display',
    displayCss: "'Playfair Display', Georgia, serif",
    sansCss: "'Inter', system-ui, sans-serif",
    sample: 'Classic heritage elegance',
  },
  space: {
    key: 'space',
    label: '5. Space Grotesk',
    displayCss: "'Space Grotesk', system-ui, sans-serif",
    sansCss: "'Inter', system-ui, sans-serif",
    sample: 'Contemporary pro-shop edge',
  },
};

export const THEME_KEYS = Object.keys(PREMIUM_THEMES) as ThemeKey[];
export const FONT_KEYS = Object.keys(PREMIUM_FONTS) as FontKey[];
