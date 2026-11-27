/* ═══════════════════════════════════════════════════════════
   ElCelebrate — Shared TypeScript Types
   ═══════════════════════════════════════════════════════════ */

export type CardCategory = 'birthday' | 'anniversary' | 'graduation' | 'invitation' | 'wedding' | 'love' | 'greetings';

export type UnboxStyle = 'envelope' | 'giftbox' | 'ribbon';

export type ThematicUnboxStyle =
  | 'gate-split'
  | 'curtain-lift'
  | 'wax-seal'
  | 'giftbox-pop'
  | 'ribbon-untie'
  | 'wax-seal-letter'
  | 'folded-note'
  | 'diploma-scroll'
  | 'folder-reveal'
  | 'vip-sleeve'
  | 'gold-envelope'
  | 'jewelry-box'
  | 'bifold-card'
  | 'festive-envelope';

export type AmbientEffectType = 'petals' | 'golden-sparkles' | 'hearts' | 'confetti-float' | 'starlight' | 'lanterns' | 'butterflies' | 'bokeh' | 'sparklers' | 'snowfall' | 'hearts-petals' | 'jasmine' | 'beras-kuning' | 'keraton-glow' | 'fireflies' | 'champagne-dust' | 'prism-glow' | 'sakura-drift' | 'floating-pearls' | 'aurora-mist' | 'none';

export type WeddingTemplateId =
  | 'atelier-velvet'
  | 'keraton-royal-maroon'
  | 'melati-rose-garden'
  | 'sunda-siger-ivory'
  | 'kubah-zamrud-islami'
  | 'minang-songket-emas'
  | 'sakral-katedral-ivory'
  | 'puri-padma-bali'
  | 'teratai-dharma-gold'
  | 'ulos-batak-maroon'
  | 'sangjit-imperial-red'
  | 'sutera-bugis-emas'
  | 'dayak-enggang-borneo'
  | 'melayu-sriwijaya-emas'
  | 'betawi-kembang-kelapa';

export type CornerOrnamentType =
  | 'none'
  | 'botanical'
  | 'keraton'
  | 'melati'
  | 'pucukrebung'
  | 'artdeco'
  | 'baroque'
  | 'diamond-frame'
  | 'celestial'
  | 'gunungan'
  | 'mandala'
  | 'batik-floral'
  | 'songket'
  | 'arabesque'
  | 'cathedral-lily'
  | 'bali-padma'
  | 'dharma-lotus'
  | 'ulos-gorga'
  | 'shuangxi-lattice'
  | 'sutera-sengkang'
  | 'dayak-talawang'
  | 'sriwijaya-tanjung'
  | 'betawi-gigi-balang';

/** Wedding-specific structured data stored inside ThemeConfig.weddingData */
export interface WeddingEventDetail {
  date: string;       // ISO date string (YYYY-MM-DD)
  timeStart: string;  // HH:MM format
  timeEnd: string;    // HH:MM format
  venue: string;      // Venue name
  address: string;    // Full address
  mapsUrl: string;    // Google Maps URL
}

export interface WeddingDigitalEnvelope {
  bankName: string;       // Bank or e-wallet name (e.g. "BCA", "GoPay")
  accountNumber: string;  // Account number
  accountHolder: string;  // Account holder name
}

export interface WeddingData {
  bride: {
    fullName: string;
    nickname: string;
    parents: string;    // e.g. "Bapak Suharto & Ibu Sari"
  };
  groom: {
    fullName: string;
    nickname: string;
    parents: string;
  };
  akadEvent: WeddingEventDetail;
  receptionEvent: WeddingEventDetail;
  unduhMantu?: {
    enabled: boolean;
    title?: string;
    date?: string;
    time?: string;
    locationName?: string;
    address?: string;
    mapUrl?: string;
  };
  digitalEnvelope: WeddingDigitalEnvelope;
  loveStory: string;  // Optional love story / quote
  openingGreeting: string;  // Opening greeting / Salam Pembuka
  sacredQuote?: {
    enabled?: boolean;
    quote?: string;
    source?: string;
  };
  loveStoryTimeline?: Array<{
    year?: string;
    title?: string;
    story?: string;
  }>;
  dresscode?: {
    enabled?: boolean;
    colors?: string[];
    note?: string;
  };
  turutMengundang?: string;
}

export type WeddingConfig = WeddingData;

export interface InteractiveConfessionConfig {
  enabled: boolean;
  prompt?: string;
  yesText?: string;
  noText?: string;
}

export type GreetingsOccasion = 'idul-fitri' | 'natal-tahun-baru' | 'imlek' | 'idul-adha' | 'waisak' | 'nyepi' | 'kemerdekaan' | 'hari-ibu-ayah' | 'get-well-soon' | 'general' | string;

export interface ThemeConfig {
  templateId?: WeddingTemplateId;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  fontFamily: 'serif' | 'sans' | 'handwritten' | 'display';
  backgroundPattern: 'none' | 'kawung' | 'truntum' | 'megamendung' | 'songket' | 'pucukrebung' | 'parang' | 'tenun' | 'damask' | 'arabesque' | 'constellation';
  unboxStyle: UnboxStyle;
  audioTrackId: string | null;
  externalAudioUrl: string | null;
  customAudioUrl?: string | null;
  audioStartTime?: number;
  ambientEffect?: AmbientEffectType;
  cornerOrnament?: CornerOrnamentType;
  unboxingStyle?: ThematicUnboxStyle | string;
  weddingHeaderTitle?: string;
  weddingData?: WeddingData;
  passcode?: string;
  interactiveConfession?: InteractiveConfessionConfig;
  occasion?: GreetingsOccasion;
  signature?: string;
  ageMilestone?: string;
  anniversaryMilestone?: string;
  degreeMajor?: string;
  schoolCampus?: string;
  invitationEventType?: string;
  invitationTime?: string;
  invitationVenue?: string;
}

export interface Card {
  id: string;
  user_id: string;
  slug: string;
  category: CardCategory;
  recipient_name: string;
  sender_name: string;
  message: string;
  event_date: string | null;
  theme_config: ThemeConfig;
  media_urls: string[];
  is_published: boolean;
  created_at: string;
  payment_status?: 'unpaid' | 'paid' | 'admin_free' | 'expired';
  duration_days?: number;
  paid_at?: string | null;
  expires_at?: string | null;
  grace_until?: string | null;
}

export interface Wish {
  id: string;
  card_id: string;
  sender_name: string;
  message: string;
  attendance?: string;
  created_at: string;
}

export type UserRole = 'user' | 'admin' | 'super_admin';

export const ROOT_OWNER_EMAIL = 'lesynugraha@gmail.com';

/** Helper to check if a user is super_admin (or the root owner email) */
export function isSuperAdmin(role?: string | null, email?: string | null): boolean {
  if (email && email.trim().toLowerCase() === ROOT_OWNER_EMAIL.toLowerCase()) return true;
  return role === 'super_admin';
}

/** Helper to check if a user is admin or super_admin (or the root owner email) */
export function isAdminOrSuperAdmin(role?: string | null, email?: string | null): boolean {
  if (email && email.trim().toLowerCase() === ROOT_OWNER_EMAIL.toLowerCase()) return true;
  return role === 'admin' || role === 'super_admin';
}

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string | null;
  phone_number?: string | null;
  role?: 'user' | 'admin' | 'super_admin';
  created_at: string;
}

export interface Transaction {
  id: string;
  order_id: string;
  card_id: string | null;
  user_id: string;
  amount: number;
  duration_days: number;
  status: 'pending' | 'settled' | 'expired' | 'failed';
  payment_method: string;
  qr_string?: string | null;
  gateway_provider?: string;
  gateway_reference?: string | null;
  created_at: string;
  settled_at?: string | null;
}

export interface AudioTrack {
  id: string;
  name: string;
  filename: string;
  duration: number; // seconds
  mood: string;
  category: CardCategory[];
}

export interface PresignedUrlResponse {
  uploadUrl: string;
  publicUrl: string;
  key: string;
}

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  primaryColor: '#c084fc',
  secondaryColor: '#f472b6',
  backgroundColor: '#1c1c28',
  fontFamily: 'sans',
  backgroundPattern: 'none',
  unboxStyle: 'envelope',
  audioTrackId: null,
  externalAudioUrl: null,
  customAudioUrl: null,
  audioStartTime: 0,
  cornerOrnament: 'none',
};

export const CATEGORY_META: Record<CardCategory, { label: string; emoji: string; description: string }> = {
  wedding: {
    label: 'Undangan Pernikahan',
    emoji: '💍',
    description: 'Undangan digital mewah dengan animasi sinematik, musik latar, dan RSVP',
  },
  birthday: {
    label: 'Ulang Tahun',
    emoji: '🎂',
    description: 'Rayakan momen pertambahan usia dengan kejutan interaktif penuh kesan',
  },
  anniversary: {
    label: 'Anniversary',
    emoji: '💍',
    description: 'Abadikan perjalanan cinta dan momen berharga bersama pasangan',
  },
  graduation: {
    label: 'Wisuda & Kelulusan',
    emoji: '🎓',
    description: 'Apresiasi pencapaian dan babak baru keberhasilan yang membanggakan',
  },
  invitation: {
    label: 'Undangan Acara',
    emoji: '✉️',
    description: 'Undang kerabat ke jamuan, syukuran, atau perayaan istimewa',
  },
  love: {
    label: 'Surat Cinta & Romansa',
    emoji: '💌',
    description: 'Ungkapkan ketulusan perasaan dengan pesan romantis interaktif',
  },
  greetings: {
    label: 'Ucapan & Hari Raya',
    emoji: '🌙',
    description: 'Kirimkan salam hangat dan doa terbaik untuk setiap perayaan hari raya',
  },
};

export interface UnboxingOption {
  id: ThematicUnboxStyle;
  emoji: string;
  label: string;
  desc: string;
}

export const CATEGORY_UNBOXING_OPTIONS: Record<CardCategory, UnboxingOption[]> = {
  wedding: [
    { id: 'gate-split', emoji: '🏛️', label: 'Gate Split', desc: 'Pintu gerbang megah terbuka menyamping' },
    { id: 'curtain-lift', emoji: '✨', label: 'Curtain Lift', desc: 'Tirai sutra terangkat anggun ke atas' },
    { id: 'wax-seal', emoji: '💌', label: 'Wax Seal', desc: 'Amplop segel lilin terbuka elegan' },
  ],
  birthday: [
    { id: 'giftbox-pop', emoji: '🎁', label: 'Gift Box Pop', desc: 'Tutup kotak kado terbuka ke atas' },
    { id: 'ribbon-untie', emoji: '🎀', label: 'Pita Sutra Terurai', desc: 'Pita satin terlepas lembut' },
  ],
  love: [
    { id: 'wax-seal-letter', emoji: '💌', label: 'Wax Seal Love Letter', desc: 'Segel stempel lilin terbuka perlahan' },
    { id: 'folded-note', emoji: '📜', label: 'Lipatan Surat Romantis', desc: 'Lipatan kertas surat terbuka rapi' },
  ],
  graduation: [
    { id: 'diploma-scroll', emoji: '📜', label: 'Gulungan Ijazah', desc: 'Gulungan pita emas terurai rapi' },
    { id: 'folder-reveal', emoji: '🎓', label: 'Map Kehormatan', desc: 'Map embossed terbuka anggun' },
  ],
  invitation: [
    { id: 'vip-sleeve', emoji: '🎟️', label: 'VIP Pass Sleeve', desc: 'Kartu VIP meluncur keluar mewah' },
    { id: 'gold-envelope', emoji: '✉️', label: 'Amplop Hitam & Emas', desc: 'Amplop aksen emas terbuka mewah' },
  ],
  anniversary: [
    { id: 'jewelry-box', emoji: '💍', label: 'Kotak Perhiasan Velvet', desc: 'Kotak beludru terbuka berkilau' },
    { id: 'ribbon-untie', emoji: '🎀', label: 'Pita Sutra Terurai', desc: 'Pita satin terlepas lembut' },
  ],
  greetings: [
    { id: 'bifold-card', emoji: '📖', label: 'Bifold Card', desc: 'Kartu lipat 3D membuka elegan' },
    { id: 'festive-envelope', emoji: '✨', label: 'Amplop Perayaan', desc: 'Amplop bercahaya terbuka anggun' },
  ],
};

export function resolveUnboxingStyle(
  category: CardCategory | string,
  unboxingStyle?: string | null,
  legacyUnboxStyle?: string | null
): ThematicUnboxStyle {
  const cat = (category || 'birthday') as CardCategory;
  const options = CATEGORY_UNBOXING_OPTIONS[cat] || CATEGORY_UNBOXING_OPTIONS.birthday;
  const validIds = options.map((o) => o.id);

  if (unboxingStyle && validIds.includes(unboxingStyle as ThematicUnboxStyle)) {
    return unboxingStyle as ThematicUnboxStyle;
  }

  // Graceful fallback from legacy unboxStyle or category defaults
  if (legacyUnboxStyle === 'giftbox') {
    if (cat === 'anniversary') return 'jewelry-box';
    return 'giftbox-pop';
  }
  if (legacyUnboxStyle === 'ribbon') {
    return 'ribbon-untie';
  }
  if (legacyUnboxStyle === 'envelope') {
    if (cat === 'wedding') return 'gate-split';
    if (cat === 'love') return 'wax-seal-letter';
    if (cat === 'graduation') return 'diploma-scroll';
    if (cat === 'invitation') return 'gold-envelope';
    if (cat === 'greetings') return 'festive-envelope';
    if (cat === 'birthday') return 'giftbox-pop';
    if (cat === 'anniversary') return 'jewelry-box';
  }

  // Fallback to the first curated option for this category
  return options[0].id;
}
