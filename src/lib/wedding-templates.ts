import type {
  AmbientEffectType,
  CornerOrnamentType,
  ThematicUnboxStyle,
  ThemeConfig,
  WeddingTemplateId,
} from './types';

export type TemplateCategory = 'modern' | 'adat' | 'religi';
export type TemplateFrameShape = 'classic-rounded' | 'arch-dome' | 'arch-flat' | 'medallion-ring';
export type TemplateCardVariant =
  | 'glass-dark'
  | 'arch-maroon-veil'
  | 'parchment-rose'
  | 'emerald-frosted'
  | 'cathedral-navy-glass'
  | 'temple-stone-gold'
  | 'imperial-crimson-gold'
  | 'borneo-ebony-gold';
export type TemplateDividerStyle = 'filigree' | 'wave-drift' | 'gunungan-crest';
export type TemplatePatternStyle =
  | 'none'
  | 'kawung'
  | 'floral-weave'
  | 'arabesque'
  | 'songket'
  | 'cathedral-arch'
  | 'bali-carving'
  | 'lotus-lattice'
  | 'ulos-weave'
  | 'chinese-lattice'
  | 'sengkang-weave'
  | 'dayak-aso'
  | 'sriwijaya-songket'
  | 'betawi-gigi';

/**
 * Optional drop-in custom artwork assets stored under `public/templates/<templateId>/`.
 * Leave fields undefined to rely cleanly on built-in procedural SVG motifs with zero 404 requests.
 */
export interface WeddingTemplateAssets {
  backdropUrl?: string;
  cornerPrimaryUrl?: string;
  cornerSecondaryUrl?: string;
  wreathOverlayUrl?: string;
}

export interface WeddingTemplateSpec {
  id: WeddingTemplateId;
  name: string;
  subtitle: string;
  badge: string;
  category: TemplateCategory;
  swatches: [string, string, string];
  defaults: {
    primaryColor: string;
    secondaryColor: string;
    backgroundColor: string;
    fontFamily: ThemeConfig['fontFamily'];
    cornerOrnament: CornerOrnamentType;
    ambientEffect?: AmbientEffectType;
    unboxingStyle?: ThematicUnboxStyle;
  };
  frameShape: TemplateFrameShape;
  cardVariant: TemplateCardVariant;
  dividerStyle: TemplateDividerStyle;
  patternStyle: TemplatePatternStyle;
  coverBlurPx: 0 | 18;
  swayOrnaments: boolean;
  heroDrift?: boolean;
  assets?: WeddingTemplateAssets;
}

export const WEDDING_TEMPLATES: Record<WeddingTemplateId, WeddingTemplateSpec> = {
  'atelier-velvet': {
    id: 'atelier-velvet',
    name: 'Signature Atelier',
    subtitle: 'Modern Luxury • Obsidian & Emas',
    badge: 'Default',
    category: 'modern',
    swatches: ['#181522', '#f5c563', '#e07a93'],
    defaults: {
      primaryColor: '#f5c563',
      secondaryColor: '#e07a93',
      backgroundColor: '#181522',
      fontFamily: 'sans',
      cornerOrnament: 'botanical',
      ambientEffect: 'golden-sparkles',
      unboxingStyle: 'gate-split',
    },
    frameShape: 'classic-rounded',
    cardVariant: 'glass-dark',
    dividerStyle: 'filigree',
    patternStyle: 'none',
    coverBlurPx: 0,
    swayOrnaments: false,
  },
  'keraton-royal-maroon': {
    id: 'keraton-royal-maroon',
    name: 'Keraton Royal Maroon',
    subtitle: 'Adat Jawa • Maroon & Emas',
    badge: 'Adat Jawa',
    category: 'adat',
    swatches: ['#420c24', '#e7d39f', '#1c050f'],
    defaults: {
      primaryColor: '#420c24',
      secondaryColor: '#e7d39f',
      backgroundColor: '#1c050f',
      fontFamily: 'serif',
      cornerOrnament: 'gunungan',
      ambientEffect: 'keraton-glow',
      unboxingStyle: 'gate-split',
    },
    frameShape: 'arch-dome',
    cardVariant: 'arch-maroon-veil',
    dividerStyle: 'gunungan-crest',
    patternStyle: 'kawung',
    coverBlurPx: 0,
    swayOrnaments: true,
  },
  'melati-rose-garden': {
    id: 'melati-rose-garden',
    name: 'Melati Rose Garden',
    subtitle: 'Floral Nusantara • Rose & Emas',
    badge: 'Floral',
    category: 'modern',
    swatches: ['#a5495c', '#d4af37', '#231016'],
    defaults: {
      primaryColor: '#a5495c',
      secondaryColor: '#d4af37',
      backgroundColor: '#231016',
      fontFamily: 'serif',
      cornerOrnament: 'batik-floral',
      ambientEffect: 'jasmine',
      unboxingStyle: 'curtain-lift',
    },
    frameShape: 'medallion-ring',
    cardVariant: 'parchment-rose',
    dividerStyle: 'wave-drift',
    patternStyle: 'floral-weave',
    coverBlurPx: 18,
    swayOrnaments: true,
    heroDrift: true,
  },
  'sunda-siger-ivory': {
    id: 'sunda-siger-ivory',
    name: 'Sunda Siger Ivory',
    subtitle: 'Adat Sunda • Perunggu & Gading',
    badge: 'Adat Sunda',
    category: 'adat',
    swatches: ['#8c6239', '#e6c88a', '#1f1710'],
    defaults: {
      primaryColor: '#8c6239',
      secondaryColor: '#e6c88a',
      backgroundColor: '#1f1710',
      fontFamily: 'serif',
      cornerOrnament: 'batik-floral',
      ambientEffect: 'beras-kuning',
      unboxingStyle: 'curtain-lift',
    },
    frameShape: 'arch-flat',
    cardVariant: 'parchment-rose',
    dividerStyle: 'gunungan-crest',
    patternStyle: 'floral-weave',
    coverBlurPx: 18,
    swayOrnaments: true,
  },
  'kubah-zamrud-islami': {
    id: 'kubah-zamrud-islami',
    name: 'Kubah Zamrud',
    subtitle: 'Islami Nusantara • Zamrud & Emas',
    badge: 'Islami',
    category: 'religi',
    swatches: ['#0b3b2d', '#d4af37', '#061e17'],
    defaults: {
      primaryColor: '#0b3b2d',
      secondaryColor: '#d4af37',
      backgroundColor: '#061e17',
      fontFamily: 'serif',
      cornerOrnament: 'arabesque',
      ambientEffect: 'starlight',
      unboxingStyle: 'gate-split',
    },
    frameShape: 'arch-flat',
    cardVariant: 'emerald-frosted',
    dividerStyle: 'gunungan-crest',
    patternStyle: 'arabesque',
    coverBlurPx: 0,
    swayOrnaments: true,
  },
  'minang-songket-emas': {
    id: 'minang-songket-emas',
    name: 'Songket Gadang',
    subtitle: 'Adat Minang • Merah & Songket Emas',
    badge: 'Adat Minang',
    category: 'adat',
    swatches: ['#7a161e', '#f0c27b', '#210609'],
    defaults: {
      primaryColor: '#7a161e',
      secondaryColor: '#f0c27b',
      backgroundColor: '#210609',
      fontFamily: 'serif',
      cornerOrnament: 'songket',
      ambientEffect: 'golden-sparkles',
      unboxingStyle: 'gate-split',
    },
    frameShape: 'arch-dome',
    cardVariant: 'arch-maroon-veil',
    dividerStyle: 'wave-drift',
    patternStyle: 'songket',
    coverBlurPx: 0,
    swayOrnaments: true,
  },
  'sakral-katedral-ivory': {
    id: 'sakral-katedral-ivory',
    name: 'Sakral Katedral',
    subtitle: 'Kristen & Katolik • Navy & Gading',
    badge: 'Kristen & Katolik',
    category: 'religi',
    swatches: ['#1d3557', '#e6d5b8', '#0f1b2d'],
    defaults: {
      primaryColor: '#1d3557',
      secondaryColor: '#e6d5b8',
      backgroundColor: '#0f1b2d',
      fontFamily: 'serif',
      cornerOrnament: 'cathedral-lily',
      ambientEffect: 'starlight',
      unboxingStyle: 'curtain-lift',
    },
    frameShape: 'arch-dome',
    cardVariant: 'cathedral-navy-glass',
    dividerStyle: 'gunungan-crest',
    patternStyle: 'cathedral-arch',
    coverBlurPx: 18,
    swayOrnaments: true,
    heroDrift: true,
  },
  'puri-padma-bali': {
    id: 'puri-padma-bali',
    name: 'Puri Padma Bali',
    subtitle: 'Hindu & Bali • Cendana & Emas',
    badge: 'Hindu & Bali',
    category: 'religi',
    swatches: ['#8c5a2b', '#e3b963', '#1c140e'],
    defaults: {
      primaryColor: '#8c5a2b',
      secondaryColor: '#e3b963',
      backgroundColor: '#1c140e',
      fontFamily: 'serif',
      cornerOrnament: 'bali-padma',
      ambientEffect: 'golden-sparkles',
      unboxingStyle: 'gate-split',
    },
    frameShape: 'arch-flat',
    cardVariant: 'temple-stone-gold',
    dividerStyle: 'gunungan-crest',
    patternStyle: 'bali-carving',
    coverBlurPx: 0,
    swayOrnaments: true,
  },
  'teratai-dharma-gold': {
    id: 'teratai-dharma-gold',
    name: 'Teratai Dharma',
    subtitle: 'Buddha • Emas Hangat & Teratai',
    badge: 'Buddha',
    category: 'religi',
    swatches: ['#9c6b30', '#f0d494', '#1d150b'],
    defaults: {
      primaryColor: '#9c6b30',
      secondaryColor: '#f0d494',
      backgroundColor: '#1d150b',
      fontFamily: 'serif',
      cornerOrnament: 'dharma-lotus',
      ambientEffect: 'golden-sparkles',
      unboxingStyle: 'curtain-lift',
    },
    frameShape: 'medallion-ring',
    cardVariant: 'temple-stone-gold',
    dividerStyle: 'wave-drift',
    patternStyle: 'lotus-lattice',
    coverBlurPx: 18,
    swayOrnaments: true,
    heroDrift: true,
  },
  'ulos-batak-maroon': {
    id: 'ulos-batak-maroon',
    name: 'Ulos Marhata',
    subtitle: 'Adat Batak • Merah Ulos & Emas',
    badge: 'Adat Batak',
    category: 'adat',
    swatches: ['#6b141c', '#e6c27a', '#160709'],
    defaults: {
      primaryColor: '#6b141c',
      secondaryColor: '#e6c27a',
      backgroundColor: '#160709',
      fontFamily: 'serif',
      cornerOrnament: 'ulos-gorga',
      ambientEffect: 'keraton-glow',
      unboxingStyle: 'gate-split',
    },
    frameShape: 'arch-dome',
    cardVariant: 'arch-maroon-veil',
    dividerStyle: 'gunungan-crest',
    patternStyle: 'ulos-weave',
    coverBlurPx: 0,
    swayOrnaments: true,
  },
  'sangjit-imperial-red': {
    id: 'sangjit-imperial-red',
    name: 'Shuangxi Imperial',
    subtitle: 'Tionghoa / Sangjit • Merah & Emas',
    badge: 'Tionghoa / Sangjit',
    category: 'adat',
    swatches: ['#8f1119', '#f3cf7a', '#240507'],
    defaults: {
      primaryColor: '#8f1119',
      secondaryColor: '#f3cf7a',
      backgroundColor: '#240507',
      fontFamily: 'serif',
      cornerOrnament: 'shuangxi-lattice',
      ambientEffect: 'golden-sparkles',
      unboxingStyle: 'gate-split',
    },
    frameShape: 'medallion-ring',
    cardVariant: 'imperial-crimson-gold',
    dividerStyle: 'wave-drift',
    patternStyle: 'chinese-lattice',
    coverBlurPx: 0,
    swayOrnaments: true,
  },
  'sutera-bugis-emas': {
    id: 'sutera-bugis-emas',
    name: 'Sutera Sengkang',
    subtitle: 'Adat Bugis • Hijau Sutera & Emas',
    badge: 'Adat Bugis',
    category: 'adat',
    swatches: ['#0e4738', '#f0ca75', '#07221b'],
    defaults: {
      primaryColor: '#0e4738',
      secondaryColor: '#f0ca75',
      backgroundColor: '#07221b',
      fontFamily: 'serif',
      cornerOrnament: 'sutera-sengkang',
      ambientEffect: 'keraton-glow',
      unboxingStyle: 'gate-split',
    },
    frameShape: 'arch-flat',
    cardVariant: 'emerald-frosted',
    dividerStyle: 'gunungan-crest',
    patternStyle: 'sengkang-weave',
    coverBlurPx: 0,
    swayOrnaments: true,
  },
  'dayak-enggang-borneo': {
    id: 'dayak-enggang-borneo',
    name: 'Enggang Borneo',
    subtitle: 'Adat Dayak • Eboni, Merah & Emas',
    badge: 'Adat Dayak',
    category: 'adat',
    swatches: ['#7d1d1d', '#eab863', '#170f0b'],
    defaults: {
      primaryColor: '#7d1d1d',
      secondaryColor: '#eab863',
      backgroundColor: '#170f0b',
      fontFamily: 'serif',
      cornerOrnament: 'dayak-talawang',
      ambientEffect: 'keraton-glow',
      unboxingStyle: 'gate-split',
    },
    frameShape: 'arch-dome',
    cardVariant: 'borneo-ebony-gold',
    dividerStyle: 'gunungan-crest',
    patternStyle: 'dayak-aso',
    coverBlurPx: 0,
    swayOrnaments: true,
  },
  'melayu-sriwijaya-emas': {
    id: 'melayu-sriwijaya-emas',
    name: 'Sriwijaya Melayu',
    subtitle: 'Palembang & Melayu • Ungu & Emas',
    badge: 'Palembang & Melayu',
    category: 'adat',
    swatches: ['#4a153b', '#f2cb74', '#1a0815'],
    defaults: {
      primaryColor: '#4a153b',
      secondaryColor: '#f2cb74',
      backgroundColor: '#1a0815',
      fontFamily: 'serif',
      cornerOrnament: 'sriwijaya-tanjung',
      ambientEffect: 'golden-sparkles',
      unboxingStyle: 'gate-split',
    },
    frameShape: 'arch-dome',
    cardVariant: 'arch-maroon-veil',
    dividerStyle: 'wave-drift',
    patternStyle: 'sriwijaya-songket',
    coverBlurPx: 0,
    swayOrnaments: true,
  },
  'betawi-kembang-kelapa': {
    id: 'betawi-kembang-kelapa',
    name: 'Kembang Betawi',
    subtitle: 'Adat Betawi • Hijau & Kembang Emas',
    badge: 'Adat Betawi',
    category: 'adat',
    swatches: ['#14533c', '#f2c96b', '#0a241b'],
    defaults: {
      primaryColor: '#14533c',
      secondaryColor: '#f2c96b',
      backgroundColor: '#0a241b',
      fontFamily: 'serif',
      cornerOrnament: 'betawi-gigi-balang',
      ambientEffect: 'jasmine',
      unboxingStyle: 'curtain-lift',
    },
    frameShape: 'arch-flat',
    cardVariant: 'emerald-frosted',
    dividerStyle: 'wave-drift',
    patternStyle: 'betawi-gigi',
    coverBlurPx: 18,
    swayOrnaments: true,
    heroDrift: true,
  },
};

export const WEDDING_TEMPLATE_LIST: WeddingTemplateSpec[] = [
  WEDDING_TEMPLATES['atelier-velvet'],
  WEDDING_TEMPLATES['keraton-royal-maroon'],
  WEDDING_TEMPLATES['melati-rose-garden'],
  WEDDING_TEMPLATES['sunda-siger-ivory'],
  WEDDING_TEMPLATES['kubah-zamrud-islami'],
  WEDDING_TEMPLATES['minang-songket-emas'],
  WEDDING_TEMPLATES['sakral-katedral-ivory'],
  WEDDING_TEMPLATES['puri-padma-bali'],
  WEDDING_TEMPLATES['teratai-dharma-gold'],
  WEDDING_TEMPLATES['ulos-batak-maroon'],
  WEDDING_TEMPLATES['sangjit-imperial-red'],
  WEDDING_TEMPLATES['sutera-bugis-emas'],
  WEDDING_TEMPLATES['dayak-enggang-borneo'],
  WEDDING_TEMPLATES['melayu-sriwijaya-emas'],
  WEDDING_TEMPLATES['betawi-kembang-kelapa'],
];

/**
 * Maps a template's cardVariant identifier to its scoped CSS frosted surface class.
 */
export function getTemplateCardVariantClass(cardVariant: TemplateCardVariant): string {
  switch (cardVariant) {
    case 'arch-maroon-veil':
      return 'tpl-card-arch-maroon-veil';
    case 'parchment-rose':
      return 'tpl-card-parchment-rose';
    case 'emerald-frosted':
      return 'tpl-card-emerald-frosted';
    case 'cathedral-navy-glass':
      return 'tpl-card-cathedral-navy-glass';
    case 'temple-stone-gold':
      return 'tpl-card-temple-stone-gold';
    case 'imperial-crimson-gold':
      return 'tpl-card-imperial-crimson-gold';
    case 'borneo-ebony-gold':
      return 'tpl-card-borneo-ebony-gold';
    case 'glass-dark':
    default:
      return '';
  }
}

/**
 * Enforces the zero-overlap custom-corner override guard: custom WebP/SVG corner artwork
 * is only rendered when the resolved corner ornament is enabled and matches the template default.
 */
export function shouldUseCustomTemplateCorners(
  template: WeddingTemplateSpec,
  resolvedOrnament?: string | null
): boolean {
  return Boolean(
    template.id !== 'atelier-velvet' &&
    template.assets?.cornerPrimaryUrl &&
    resolvedOrnament &&
    resolvedOrnament !== 'none' &&
    resolvedOrnament === template.defaults.cornerOrnament
  );
}

/**
 * Resolves a saved templateId safely, falling back to Signature Atelier (`atelier-velvet`)
 * for undefined or legacy theme_config values.
 */
export function getWeddingTemplate(templateId?: string | null): WeddingTemplateSpec {
  if (templateId && Object.prototype.hasOwnProperty.call(WEDDING_TEMPLATES, templateId)) {
    return WEDDING_TEMPLATES[templateId as WeddingTemplateId];
  }
  return WEDDING_TEMPLATES['atelier-velvet'];
}

function sanitizeHexColor(hex?: string | null, fallback = 'e7d39f'): string {
  const cleaned = String(hex || '').replace(/[^0-9a-fA-F]/g, '').slice(0, 6);
  if (cleaned.length === 3) {
    return cleaned
      .split('')
      .map((ch) => ch + ch)
      .join('');
  }
  return cleaned.length === 6 ? cleaned : fallback;
}

/**
 * Generates an encoded SVG data URI wallpaper pattern tailored to each Nusantara template preset.
 */
export function getTemplateBackdropSvgDataUri(
  patternStyle: TemplatePatternStyle,
  strokeColor: string
): { image: string; size: string } {
  if (!patternStyle || patternStyle === 'none') {
    return { image: 'none', size: 'auto' };
  }

  const strokeHex = sanitizeHexColor(strokeColor);

  switch (patternStyle) {
    case 'kawung':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='32' cy='21' rx='7' ry='11' fill='%23${strokeHex}' fill-opacity='0.06' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='1.1'/%3E%3Cellipse cx='32' cy='43' rx='7' ry='11' fill='%23${strokeHex}' fill-opacity='0.06' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='1.1'/%3E%3Cellipse cx='21' cy='32' rx='11' ry='7' fill='%23${strokeHex}' fill-opacity='0.06' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='1.1'/%3E%3Cellipse cx='43' cy='32' rx='11' ry='7' fill='%23${strokeHex}' fill-opacity='0.06' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='1.1'/%3E%3Ccircle cx='32' cy='32' r='2' fill='%23${strokeHex}' fill-opacity='0.18'/%3E%3Ccircle cx='0' cy='0' r='2' fill='%23${strokeHex}' fill-opacity='0.15'/%3E%3Ccircle cx='64' cy='0' r='2' fill='%23${strokeHex}' fill-opacity='0.15'/%3E%3Ccircle cx='0' cy='64' r='2' fill='%23${strokeHex}' fill-opacity='0.15'/%3E%3Ccircle cx='64' cy='64' r='2' fill='%23${strokeHex}' fill-opacity='0.15'/%3E%3C/svg%3E")`,
        size: '64px 64px',
      };

    case 'floral-weave':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='56' height='56' viewBox='0 0 56 56' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M28 10c4 5 4 12 0 18-4-6-4-13 0-18zM28 46c4-5 4-12 0-18-4 6-4 13 0 18zM10 28c5-4 12-4 18 0-6 4-13 4-18 0zM46 28c-5-4-12-4-18 0 6 4 13 4 18 0z' fill='%23${strokeHex}' fill-opacity='0.07' stroke='%23${strokeHex}' stroke-opacity='0.13' stroke-width='1'/%3E%3Ccircle cx='28' cy='28' r='2.5' fill='%23${strokeHex}' fill-opacity='0.18'/%3E%3Ccircle cx='12' cy='12' r='1.3' fill='%23${strokeHex}' fill-opacity='0.12'/%3E%3Ccircle cx='44' cy='12' r='1.3' fill='%23${strokeHex}' fill-opacity='0.12'/%3E%3Ccircle cx='12' cy='44' r='1.3' fill='%23${strokeHex}' fill-opacity='0.12'/%3E%3Ccircle cx='44' cy='44' r='1.3' fill='%23${strokeHex}' fill-opacity='0.12'/%3E%3C/svg%3E")`,
        size: '56px 56px',
      };

    case 'arabesque':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='20' y='20' width='20' height='20' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='1.1'/%3E%3Crect x='20' y='20' width='20' height='20' transform='rotate(45 30 30)' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='1.1'/%3E%3Cpath d='M30 0v14M30 46v14M0 30h14M46 30h14' stroke='%23${strokeHex}' stroke-opacity='0.1' stroke-width='1'/%3E%3Ccircle cx='30' cy='30' r='2' fill='%23${strokeHex}' fill-opacity='0.18'/%3E%3C/svg%3E")`,
        size: '60px 60px',
      };

    case 'songket':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='52' height='52' viewBox='0 0 52 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M26 2L50 26 26 50 2 26Z' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='1.2'/%3E%3Cpath d='M26 11L41 26 26 41 11 26Z' fill='%23${strokeHex}' fill-opacity='0.05' stroke='%23${strokeHex}' stroke-opacity='0.12' stroke-width='1'/%3E%3Cpath d='M26 19L33 26 26 33 19 26Z' fill='%23${strokeHex}' fill-opacity='0.14'/%3E%3C/svg%3E")`,
        size: '52px 52px',
      };

    case 'cathedral-arch':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M8 64V34C8 19 20 8 32 4c12 4 24 15 24 30v30' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.13' stroke-width='1.1'/%3E%3Cpath d='M18 64V38c0-10 6-18 14-22 8 4 14 12 14 22v26' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.09' stroke-width='0.9'/%3E%3Ccircle cx='32' cy='28' r='5' fill='%23${strokeHex}' fill-opacity='0.05' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='0.9'/%3E%3Cpath d='M32 20v16M24 28h16' stroke='%23${strokeHex}' stroke-opacity='0.11' stroke-width='0.8'/%3E%3C/svg%3E")`,
        size: '64px 64px',
      };

    case 'bali-carving':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='32' cy='32' r='16' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.12' stroke-width='1'/%3E%3Cpath d='M32 12c4 7 4 13 0 20-4-7-4-13 0-20zM32 52c4-7 4-13 0-20-4 7-4 13 0 20zM12 32c7-4 13-4 20 0-7 4-13 4-20 0zM52 32c-7-4-13-4-20 0 7 4 13 4 20 0z' fill='%23${strokeHex}' fill-opacity='0.06' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='0.9'/%3E%3Cpath d='M0 0c8 0 12 4 12 12M64 0c-8 0-12 4-12 12M0 64c8 0 12-4 12-12M64 64c-8 0-12-4-12-12' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.1' stroke-width='1'/%3E%3Ccircle cx='32' cy='32' r='2.4' fill='%23${strokeHex}' fill-opacity='0.18'/%3E%3C/svg%3E")`,
        size: '64px 64px',
      };

    case 'lotus-lattice':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='24' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.09' stroke-width='1'/%3E%3Cpath d='M30 12c5 6 5 12 0 18-5-6-5-12 0-18zM30 48c5-6 5-12 0-18-5 6-5 12 0 18zM12 30c6-5 12-5 18 0-6 5-12 5-18 0zM48 30c-6-5-12-5-18 0 6 5 12 5 18 0z' fill='%23${strokeHex}' fill-opacity='0.06' stroke='%23${strokeHex}' stroke-opacity='0.13' stroke-width='0.9'/%3E%3Cpath d='M18 18c5 2 9 6 12 12-6-3-10-7-12-12zM42 18c-5 2-9 6-12 12 6-3 10-7 12-12zM18 42c5-2 9-6 12-12-6 3-10 7-12 12zM42 42c-5-2-9-6-12-12 6 3 10 7 12 12z' fill='%23${strokeHex}' fill-opacity='0.05' stroke='%23${strokeHex}' stroke-opacity='0.1' stroke-width='0.8'/%3E%3Ccircle cx='30' cy='30' r='2.2' fill='%23${strokeHex}' fill-opacity='0.18'/%3E%3C/svg%3E")`,
        size: '60px 60px',
      };

    case 'ulos-weave':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='56' height='56' viewBox='0 0 56 56' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 8h56M0 48h56M0 14h56M0 42h56' stroke='%23${strokeHex}' stroke-opacity='0.11' stroke-width='0.9'/%3E%3Cpath d='M28 14L44 28 28 42 12 28Z' fill='%23${strokeHex}' fill-opacity='0.05' stroke='%23${strokeHex}' stroke-opacity='0.15' stroke-width='1.1'/%3E%3Cpath d='M28 20L36 28 28 36 20 28Z' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='0.9'/%3E%3Cpath d='M0 28l8-6v12zM56 28l-8-6v12z' fill='%23${strokeHex}' fill-opacity='0.08'/%3E%3Ccircle cx='28' cy='28' r='1.8' fill='%23${strokeHex}' fill-opacity='0.18'/%3E%3C/svg%3E")`,
        size: '56px 56px',
      };

    case 'chinese-lattice':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='6' y='6' width='48' height='48' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.12' stroke-width='1'/%3E%3Cpath d='M14 6v14h10V10h12v10h10V6M14 54V40h10v10h12V40h10v14M6 14h14v10H10v12h10v10H6M54 14H40v10h10v12H40v10h14' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.13' stroke-width='1'/%3E%3Crect x='24' y='24' width='12' height='12' fill='%23${strokeHex}' fill-opacity='0.05' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='0.9'/%3E%3Ccircle cx='30' cy='30' r='1.8' fill='%23${strokeHex}' fill-opacity='0.18'/%3E%3C/svg%3E")`,
        size: '60px 60px',
      };

    case 'sengkang-weave':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='56' height='56' viewBox='0 0 56 56' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 28L28 0 56 28 28 56Z' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.13' stroke-width='1'/%3E%3Cpath d='M14 0v56M42 0v56M0 14h56M0 42h56' stroke='%23${strokeHex}' stroke-opacity='0.08' stroke-width='0.9'/%3E%3Cpath d='M28 18L38 28 28 38 18 28Z' fill='%23${strokeHex}' fill-opacity='0.06' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='1'/%3E%3Ccircle cx='28' cy='28' r='2' fill='%23${strokeHex}' fill-opacity='0.18'/%3E%3C/svg%3E")`,
        size: '56px 56px',
      };

    case 'dayak-aso':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M32 6c10 0 18 8 18 18 0 6-5 10-10 8-4-2-4-8 2-8M32 58c-10 0-18-8-18-18 0-6 5-10 10-8 4 2 4 8-2 8' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='1.1' stroke-linecap='round'/%3E%3Cpath d='M6 32c0-10 8-18 18-18 6 0 10 5 8 10-2 4-8 4-8-2M58 32c0 10-8 18-18 18-6 0-10-5-8-10 2-4 8-4 8 2' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.12' stroke-width='1.1' stroke-linecap='round'/%3E%3Cpolygon points='32,22 42,32 32,42 22,32' fill='%23${strokeHex}' fill-opacity='0.06' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='1'/%3E%3Ccircle cx='32' cy='32' r='2.2' fill='%23${strokeHex}' fill-opacity='0.18'/%3E%3C/svg%3E")`,
        size: '64px 64px',
      };

    case 'sriwijaya-songket':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='56' height='56' viewBox='0 0 56 56' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M28 6l4 14 14 4-14 4-4 14-4-14-14-4 14-4z' fill='%23${strokeHex}' fill-opacity='0.06' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='1'/%3E%3Cpath d='M28 0L56 28 28 56 0 28Z' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.11' stroke-width='1'/%3E%3Ccircle cx='28' cy='24' r='2' fill='%23${strokeHex}' fill-opacity='0.18'/%3E%3Ccircle cx='0' cy='0' r='1.8' fill='%23${strokeHex}' fill-opacity='0.14'/%3E%3Ccircle cx='56' cy='0' r='1.8' fill='%23${strokeHex}' fill-opacity='0.14'/%3E%3C/svg%3E")`,
        size: '56px 56px',
      };

    case 'betawi-gigi':
      return {
        image: `url("data:image/svg+xml,%3Csvg width='60' height='44' viewBox='0 0 60 44' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16L10 6L20 16L30 6L40 16L50 6L60 16' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.14' stroke-width='1.1'/%3E%3Cpath d='M0 38L10 28L20 38L30 28L40 38L50 28L60 38' fill='none' stroke='%23${strokeHex}' stroke-opacity='0.12' stroke-width='1.1'/%3E%3Ccircle cx='10' cy='22' r='2' fill='%23${strokeHex}' fill-opacity='0.16'/%3E%3Ccircle cx='30' cy='22' r='2' fill='%23${strokeHex}' fill-opacity='0.16'/%3E%3Ccircle cx='50' cy='22' r='2' fill='%23${strokeHex}' fill-opacity='0.16'/%3E%3C/svg%3E")`,
        size: '60px 44px',
      };

    default:
      return { image: 'none', size: 'auto' };
  }
}

/**
 * Returns a high-contrast accent color for dark surfaces when a template's primary color
 * is itself dark (such as Keraton Maroon or Kubah Emerald).
 */
export function getTemplateReadableHeadingColor(primaryColor: string, secondaryColor: string): string {
  const clean = sanitizeHexColor(primaryColor, '');
  if (clean.length !== 6) return primaryColor || secondaryColor || '#f5c563';
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  if (luminance < 0.16 && secondaryColor) {
    return secondaryColor;
  }
  return primaryColor;
}

/**
 * Builds lightweight, pointer-safe decorative dividers for Nusantara template sections.
 */
export function renderTemplateDividerHtml(
  dividerStyle: TemplateDividerStyle,
  primaryColor: string,
  secondaryColor: string,
  compact: boolean = false
): string {
  if (dividerStyle === 'filigree') {
    return '';
  }

  const accentHex = `#${sanitizeHexColor(secondaryColor, 'e7d39f')}`;
  const baseHex = `#${sanitizeHexColor(primaryColor, '420c24')}`;

  if (dividerStyle === 'wave-drift') {
    const heightClass = compact ? 'h-5' : 'h-7 sm:h-8';
    return `
      <div class="pointer-events-none relative w-full ${heightClass} overflow-hidden select-none my-2" aria-hidden="true">
        <svg class="elc-wave-layer-1 pointer-events-none absolute -left-16 inset-y-0 w-[calc(100%+8rem)] h-full" viewBox="0 0 480 28" preserveAspectRatio="none">
          <path d="M0 14 Q 60 2, 120 14 T 240 14 T 360 14 T 480 14 V 28 H 0 Z" fill="${baseHex}" fill-opacity="0.22" />
        </svg>
        <svg class="elc-wave-layer-2 pointer-events-none absolute -left-16 inset-y-0 w-[calc(100%+8rem)] h-full" viewBox="0 0 480 28" preserveAspectRatio="none">
          <path d="M0 16 Q 60 6, 120 16 T 240 16 T 360 16 T 480 16 V 28 H 0 Z" fill="${accentHex}" fill-opacity="0.18" />
        </svg>
        <svg class="elc-wave-layer-3 pointer-events-none absolute -left-16 inset-y-0 w-[calc(100%+8rem)] h-full" viewBox="0 0 480 28" preserveAspectRatio="none">
          <path d="M0 18 Q 60 10, 120 18 T 240 18 T 360 18 T 480 18" fill="none" stroke="${accentHex}" stroke-opacity="0.45" stroke-width="1.25" />
        </svg>
      </div>
    `.trim();
  }

  const crestSize = compact ? 'w-5 h-5' : 'w-7 h-7 sm:w-8 sm:h-8';
  const maxWidthClass = compact ? 'max-w-[200px] my-1.5' : 'max-w-xs sm:max-w-sm my-3 sm:my-4';

  return `
    <div class="pointer-events-none flex items-center justify-center gap-3 ${maxWidthClass} mx-auto px-4 select-none" aria-hidden="true">
      <div class="h-px flex-1" style="background: linear-gradient(90deg, transparent, ${accentHex}55, ${accentHex}aa);"></div>
      <svg class="${crestSize} shrink-0 pointer-events-none" viewBox="0 0 32 32" fill="none" style="color: ${accentHex}; filter: drop-shadow(0 0 8px ${accentHex}66);">
        <path d="M16 3 C20 9, 25 14, 24 23 L16 28 L8 23 C7 14, 12 9, 16 3 Z" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="1.35" />
        <path d="M16 7 V24 M11.5 16.5 L16 12 L20.5 16.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="16" cy="20" r="1.6" fill="currentColor" />
      </svg>
      <div class="h-px flex-1" style="background: linear-gradient(270deg, transparent, ${accentHex}55, ${accentHex}aa);"></div>
    </div>
  `.trim();
}
