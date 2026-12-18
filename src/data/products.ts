import { MEDIA_ASSETS } from './siteConfig';

export type CategorySlug =
  | 'watches-organizers'
  | 'wallets-cardholders'
  | 'sunglasses-eyewear'
  | 'belts-formal-accents';

export type MaterialTheme =
  | 'Leather'
  | 'Stainless Steel'
  | 'Wood & Natural Finishes'
  | 'Acetate';

export interface ImageCrop {
  src: string;
  objectPosition?: string;
  scale?: number;
  origin?: string;
  filterClass?: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  material: MaterialTheme;
  materialNote: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  specifications: Array<{ label: string; value: string }>;
  careInstructions: string;
  variants?: string[];
  variantLabel?: string;
  images: ImageCrop[];
  keywords: string[];
  hasSizeGuide?: boolean;
  bundleWith?: string[];
}

export interface GiftSet {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  contents: string[];
  price: number;
  originalPrice: number;
  packagingInfo: string;
  image: ImageCrop;
  productIds: string[];
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: ImageCrop;
}

export interface MaterialInfo {
  id: string;
  name: MaterialTheme;
  tagline: string;
  description: string;
  image: ImageCrop;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  productPurchased: string;
  quote: string;
  note: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'watches-organizers',
    name: 'Watches & Organizers',
    shortName: 'Watches',
    description: 'Clean dress timepieces and structured storage crafted for composed daily routines.',
    image: {
      src: MEDIA_ASSETS.watches,
      objectPosition: '50% 60%',
    },
  },
  {
    slug: 'wallets-cardholders',
    name: 'Wallets & Cardholders',
    shortName: 'Wallets',
    description: 'Slim pocket silhouettes and bi-fold essentials finished with restrained stitching.',
    image: {
      src: MEDIA_ASSETS.wallets,
      objectPosition: '50% 50%',
    },
  },
  {
    slug: 'sunglasses-eyewear',
    name: 'Sunglasses & Eyewear',
    shortName: 'Eyewear',
    description: 'Balanced square and aviator frames alongside protective folding eyewear cases.',
    image: {
      src: MEDIA_ASSETS.eyewear,
      objectPosition: '50% 50%',
    },
  },
  {
    slug: 'belts-formal-accents',
    name: 'Belts & Formal Accents',
    shortName: 'Belts',
    description: 'Reversible dress belts, sleek ratchet buckles, cufflinks, and tie bars.',
    image: {
      src: MEDIA_ASSETS.belts,
      objectPosition: '50% 50%',
    },
  },
];

export const MATERIAL_THEMES: MaterialInfo[] = [
  {
    id: 'leather',
    name: 'Leather',
    tagline: 'Supple grain and structured edges',
    description:
      'Used across selected wallets, watch straps, belts, and travel cases for a balanced hand feel that pairs naturally with tailoring and daily wear.',
    image: {
      src: MEDIA_ASSETS.wallets,
      objectPosition: '24% 30%',
      scale: 1.45,
      origin: '24% 30%',
    },
  },
  {
    id: 'stainless-steel',
    name: 'Stainless Steel',
    tagline: 'Brushed finishes built for clarity',
    description:
      'Selected for watch cases, minimalist cufflinks, and brushed tie bars that offer clean reflections without unnecessary ornamentation.',
    image: {
      src: MEDIA_ASSETS.belts,
      objectPosition: '82% 72%',
      scale: 1.55,
      origin: '82% 72%',
    },
  },
  {
    id: 'wood-finishes',
    name: 'Wood & Natural Finishes',
    tagline: 'Warm architectural presentation',
    description:
      'Highlighted in desktop watch boxes and organizers designed to keep personal timepieces protected and neatly arranged at home.',
    image: {
      src: MEDIA_ASSETS.watches,
      objectPosition: '55% 58%',
      scale: 1.25,
      origin: '55% 58%',
    },
  },
  {
    id: 'acetate',
    name: 'Acetate',
    tagline: 'Sculpted eyewear silhouettes',
    description:
      'Featured across contemporary sunglasses frames, delivering structured weight, rich tonal depth, and lasting everyday balance.',
    image: {
      src: MEDIA_ASSETS.eyewear,
      objectPosition: '28% 52%',
      scale: 1.4,
      origin: '28% 52%',
    },
  },
];

/**
 * TEMPORARY MOCK CATALOG
 * All product details, pricing (in PKR), and material notes below are editable sample data
 * prepared for storefront demonstration and future backend/Shopify synchronization.
 */
export const PRODUCTS: Product[] = [
  // COLLECTION 01: WATCHES & ORGANIZERS (6)
  {
    id: 'w-01',
    slug: 'classic-mens-quartz-watch',
    sku: 'ZR-WT-101',
    name: "Classic Men's Quartz Watch",
    category: 'watches-organizers',
    categoryLabel: 'Watches & Organizers',
    price: 14500,
    originalPrice: 17500,
    inStock: true,
    isBestSeller: true,
    isFeatured: true,
    material: 'Stainless Steel',
    materialNote: 'Sample spec: Brushed steel-tone case with dark textured strap (editable).',
    shortDescription: 'Minimalist dark dial dress watch framed in a slim brushed case.',
    description:
      'Designed around clean legibility and quiet proportion, the Classic Men’s Quartz Watch sits comfortably beneath a shirt cuff while anchoring smart-casual ensembles. A dark sunray dial, crisp baton markers, and a matte leather-textured strap keep the silhouette timeless.',
    highlights: [
      'Uncluttered dark dial with slim baton hour markers',
      'Balanced case profile suitable for formal and everyday cuffs',
      'Supplied in a presentation sleeve ready for gifting',
    ],
    specifications: [
      { label: 'Movement', value: 'Quartz (sample specification)' },
      { label: 'Case Diameter', value: '40 mm (editable)' },
      { label: 'Case Finish', value: 'Brushed silver-tone metal' },
      { label: 'Strap Tone', value: 'Espresso dark brown' },
    ],
    careInstructions: 'Wipe the case and crystal gently with a dry microfiber cloth. Avoid prolonged water exposure.',
    variants: ['Espresso Strap', 'Charcoal Strap'],
    variantLabel: 'Strap Finish',
    images: [
      { src: MEDIA_ASSETS.hero, objectPosition: '66% 70%', scale: 1.5, origin: '66% 70%' },
      { src: MEDIA_ASSETS.watches, objectPosition: '36% 76%', scale: 1.35, origin: '36% 76%' },
      { src: MEDIA_ASSETS.giftSet, objectPosition: '42% 32%', scale: 1.3, origin: '42% 32%' },
    ],
    keywords: ['watch', 'quartz', 'classic', 'dress watch', 'dark dial', 'steel'],
    bundleWith: ['wl-02', 'bt-01'],
  },
  {
    id: 'w-02',
    slug: 'minimalist-stainless-steel-watch',
    sku: 'ZR-WT-102',
    name: 'Minimalist Stainless Steel Watch',
    category: 'watches-organizers',
    categoryLabel: 'Watches & Organizers',
    price: 16900,
    inStock: true,
    isBestSeller: true,
    isNewArrival: true,
    material: 'Stainless Steel',
    materialNote: 'Sample spec: Stainless steel finish with charcoal dial (verify before launch).',
    shortDescription: 'Architectural slate dial paired with crisp brushed case geometry.',
    description:
      'Stripped of visual clutter, this piece prioritizes slender hands, balanced lugs, and a muted slate dial that shifts subtly under daylight. Built for executives and minimalists seeking one reliable daily watch.',
    highlights: [
      'Low-profile bezel designed for effortless cuff clearance',
      'Muted slate dial with restrained silver indices',
      'Secure pin-buckle clasp for straightforward adjustment',
    ],
    specifications: [
      { label: 'Movement', value: 'Quartz (sample specification)' },
      { label: 'Case Diameter', value: '39 mm (editable)' },
      { label: 'Dial Color', value: 'Charcoal slate' },
      { label: 'Finish', value: 'Brushed stainless steel look' },
    ],
    careInstructions: 'Store inside a dry watch box or pouch when not in use; keep away from perfumes and harsh solvents.',
    variants: ['Brushed Silver / Slate', 'Matte Gunmetal / Black'],
    variantLabel: 'Finish',
    images: [
      { src: MEDIA_ASSETS.watches, objectPosition: '35% 75%', scale: 1.45, origin: '35% 75%' },
      { src: MEDIA_ASSETS.hero, objectPosition: '66% 68%', scale: 1.4, origin: '66% 68%' },
    ],
    keywords: ['minimalist', 'stainless steel', 'watch', 'business', 'silver'],
    bundleWith: ['wl-01', 'bt-04'],
  },
  {
    id: 'w-03',
    slug: 'black-dial-business-watch',
    sku: 'ZR-WT-103',
    name: 'Black Dial Business Watch',
    category: 'watches-organizers',
    categoryLabel: 'Watches & Organizers',
    price: 18500,
    originalPrice: 21000,
    inStock: true,
    isBestSeller: true,
    isFeatured: true,
    material: 'Stainless Steel',
    materialNote: 'Sample spec: Matte black dial with dark leather-finish strap.',
    shortDescription: 'High-contrast executive timepiece suited for tailored boardroom attire.',
    description:
      'A crisp black dial lends deliberate authority to weekday suiting without feeling oversized. Refined silver markers catch natural light cleanly, ensuring understated presence across meetings and evening dinners.',
    highlights: [
      'Deep matte black dial for instant readability',
      'Subtle crown profile for all-day wrist comfort',
      'Pairs seamlessly with black or dark brown belts',
    ],
    specifications: [
      { label: 'Movement', value: 'Analog Quartz (sample)' },
      { label: 'Case Diameter', value: '41 mm (editable)' },
      { label: 'Strap Width', value: '20 mm (editable)' },
      { label: 'Dial', value: 'Deep matte black' },
    ],
    careInstructions: 'Avoid magnetic fields and moisture. Clean strap lightly with a soft dry cloth.',
    variants: ['Black Dial / Espresso', 'Black Dial / Black'],
    variantLabel: 'Combination',
    images: [
      { src: MEDIA_ASSETS.giftSet, objectPosition: '42% 33%', scale: 1.85, origin: '42% 33%' },
      { src: MEDIA_ASSETS.hero, objectPosition: '66% 70%', scale: 1.35, origin: '66% 70%' },
    ],
    keywords: ['black dial', 'business', 'executive', 'formal watch', 'gift'],
    bundleWith: ['wl-05', 'bt-03'],
  },
  {
    id: 'w-04',
    slug: 'digital-sports-watch',
    sku: 'ZR-WT-104',
    name: 'Digital Sports Watch',
    category: 'watches-organizers',
    categoryLabel: 'Watches & Organizers',
    price: 8900,
    inStock: true,
    isNewArrival: true,
    material: 'Stainless Steel',
    materialNote: 'Sample spec: Everyday utility timepiece placeholder (update technical specs before launch).',
    shortDescription: 'Restrained everyday utility timepiece built for off-duty schedules.',
    description:
      'An uncomplicated daily companion designed for travel days, weekend errands, and active commutes. Clean matte tones keep the silhouette aligned with a mature, understated wardrobe.',
    highlights: [
      'Lightweight everyday feel for extended wear',
      'Muted dark finish avoids loud athletic styling',
      'Simple daily timekeeping layout',
    ],
    specifications: [
      { label: 'Display', value: 'Digital / Hybrid (sample spec)' },
      { label: 'Case Tone', value: 'Matte charcoal' },
      { label: 'Use Case', value: 'Casual, travel, active daily wear' },
    ],
    careInstructions: 'Rinse lightly only if rated for water resistance in final product specifications. Dry thoroughly.',
    variants: ['Matte Black', 'Graphite'],
    variantLabel: 'Colorway',
    images: [
      { src: MEDIA_ASSETS.watches, objectPosition: '38% 45%', scale: 1.6, origin: '38% 45%', filterClass: 'contrast-[1.03] saturate-[0.85]' },
      { src: MEDIA_ASSETS.hero, objectPosition: '64% 68%', scale: 1.25, origin: '64% 68%' },
    ],
    keywords: ['digital', 'sports', 'casual', 'daily watch', 'travel'],
    bundleWith: ['wl-03', 'ey-05'],
  },
  {
    id: 'w-05',
    slug: 'premium-leather-watch-box',
    sku: 'ZR-OR-105',
    name: 'Premium Leather Watch Box',
    category: 'watches-organizers',
    categoryLabel: 'Watches & Organizers',
    price: 11800,
    inStock: true,
    material: 'Leather',
    materialNote: 'Sample spec: Leather-look stitched exterior with suede-feel cushion slots.',
    shortDescription: 'Structured travel and dresser storage for treasured timepieces.',
    description:
      'Protect straps and crystals from dust and contact scratches with a softly lined multi-slot case. Clean stitched edges and brushed hardware ensure it rests comfortably on a bedroom valet or study shelf.',
    highlights: [
      'Removable soft pillows accommodate standard watch diameters',
      'Contrast stitching and brushed clasp hardware',
      'Ideal gift companion for collectors',
    ],
    specifications: [
      { label: 'Capacity', value: 'Multi-slot (confirm exact count)' },
      { label: 'Interior Lining', value: 'Soft suede-style fabric' },
      { label: 'Exterior', value: 'Cognac stitched finish' },
    ],
    careInstructions: 'Dust softly with a lint-free cloth and keep out of direct prolonged sunlight.',
    variants: ['Cognac Brown', 'Charcoal'],
    variantLabel: 'Exterior Finish',
    images: [
      { src: MEDIA_ASSETS.watches, objectPosition: '68% 36%', scale: 1.35, origin: '68% 36%' },
      { src: MEDIA_ASSETS.watches, objectPosition: '50% 50%', scale: 1.0 },
    ],
    keywords: ['watch box', 'organizer', 'storage', 'leather box', 'collector'],
    bundleWith: ['w-01', 'w-02'],
  },
  {
    id: 'w-06',
    slug: 'wooden-multi-slot-watch-organizer',
    sku: 'ZR-OR-106',
    name: 'Wooden Multi-Slot Watch Organizer',
    category: 'watches-organizers',
    categoryLabel: 'Watches & Organizers',
    price: 15400,
    originalPrice: 18000,
    inStock: true,
    isBestSeller: true,
    material: 'Wood & Natural Finishes',
    materialNote: 'Sample spec: Walnut-tone wood frame with cushioned interior compartments.',
    shortDescription: 'Walnut-tone architectural watch chest with warm suede-lined cushions.',
    description:
      'Crafted as a permanent centerpiece for your dressing table, this multi-slot organizer frames your rotation behind crisp beveled edges and warm brass-tone hinges. Designed to keep watches accessible, separated, and neatly presented.',
    highlights: [
      'Five cushioned slots keep bracelets and dials safely separated',
      'Warm walnut grain with restrained satin finish',
      'Solid hinged lid with secure brass-tone closure',
    ],
    specifications: [
      { label: 'Slots', value: '5 watch pillows (editable)' },
      { label: 'Exterior Finish', value: 'Dark walnut wood tone' },
      { label: 'Interior', value: 'Camel suede-feel lining' },
    ],
    careInstructions: 'Wipe wood exterior gently using a dry soft cloth. Avoid wet chemical polishes.',
    images: [
      { src: MEDIA_ASSETS.watches, objectPosition: '58% 58%', scale: 1.15, origin: '58% 58%' },
      { src: MEDIA_ASSETS.watches, objectPosition: '50% 50%', scale: 1.0 },
    ],
    keywords: ['wooden', 'watch organizer', 'walnut', 'watch box', 'gift for husband'],
    bundleWith: ['w-01', 'bt-05'],
  },

  // COLLECTION 02: WALLETS & CARDHOLDERS (6)
  {
    id: 'wl-01',
    slug: 'slim-rfid-pop-up-cardholder',
    sku: 'ZR-WL-201',
    name: 'Slim Pop-Up Cardholder',
    category: 'wallets-cardholders',
    categoryLabel: 'Wallets & Cardholders',
    price: 4900,
    originalPrice: 5800,
    inStock: true,
    isBestSeller: true,
    isNewArrival: true,
    material: 'Stainless Steel',
    materialNote: 'Sample spec: Matte anodized metal body. Confirm RFID shielding specs before publishing claims.',
    shortDescription: 'Pocket-light matte black card case with quick-access slide mechanism.',
    description:
      'Eliminate front-pocket bulk with a sharp matte aluminum-style cardholder that fans cards cleanly at the flick of a thumb. Sized for daily essentials without adding profile lines to tailored trousers.',
    highlights: [
      'Compact silhouette suited for front trouser or jacket pockets',
      'Smooth side lever for quick fanned card access',
      'Matte dark finish resists everyday pocket sheen',
    ],
    specifications: [
      { label: 'Capacity', value: 'Approx. 5–6 flat cards (sample spec)' },
      { label: 'Finish', value: 'Matte black metal' },
      { label: 'Note', value: 'Verify RFID specification prior to final listing' },
    ],
    careInstructions: 'Wipe exterior with a dry microfiber cloth. Avoid sharp keys in the same pocket.',
    variants: ['Matte Black', 'Brushed Charcoal'],
    variantLabel: 'Finish',
    images: [
      { src: MEDIA_ASSETS.wallets, objectPosition: '74% 34%', scale: 1.55, origin: '74% 34%' },
      { src: MEDIA_ASSETS.wallets, objectPosition: '50% 50%', scale: 1.0 },
    ],
    keywords: ['cardholder', 'slim', 'pop-up', 'minimalist wallet', 'black'],
    bundleWith: ['w-02', 'ey-01'],
  },
  {
    id: 'wl-02',
    slug: 'genuine-leather-bi-fold-wallet',
    sku: 'ZR-WL-202',
    name: 'Classic Bi-Fold Leather Wallet',
    category: 'wallets-cardholders',
    categoryLabel: 'Wallets & Cardholders',
    price: 6800,
    originalPrice: 7900,
    inStock: true,
    isBestSeller: true,
    isFeatured: true,
    material: 'Leather',
    materialNote: 'Sample spec: Editable leather grade field. Replace with verified hide details before launch.',
    shortDescription: 'Dark espresso bi-fold built for full-length notes and everyday cards.',
    description:
      'The cornerstone of a composed pocket carry. Cut with restrained proportions and clean tonal stitching, this bi-fold balances daily note storage with a profile that folds flat and slips easily into a blazer or trouser pocket.',
    highlights: [
      'Tonal perimeter stitching for understated visual discipline',
      'Organized card slots and divided currency note compartment',
      'Supplied in a protective dark gift pouch',
    ],
    specifications: [
      { label: 'Format', value: 'Classic horizontal bi-fold' },
      { label: 'Color', value: 'Dark espresso brown' },
      { label: 'Material Note', value: 'Confirm leather type prior to live launch' },
    ],
    careInstructions: 'Keep dry. Condition occasionally only with a neutral balm compatible with the verified leather type.',
    variants: ['Espresso Brown', 'Jet Black'],
    variantLabel: 'Color',
    images: [
      { src: MEDIA_ASSETS.wallets, objectPosition: '30% 30%', scale: 1.5, origin: '30% 30%' },
      { src: MEDIA_ASSETS.hero, objectPosition: '30% 58%', scale: 1.4, origin: '30% 58%' },
    ],
    keywords: ['bi-fold', 'leather wallet', 'espresso', 'brown wallet', 'everyday'],
    bundleWith: ['bt-01', 'w-01'],
  },
  {
    id: 'wl-03',
    slug: 'minimalist-front-pocket-wallet',
    sku: 'ZR-WL-203',
    name: 'Minimalist Front Pocket Wallet',
    category: 'wallets-cardholders',
    categoryLabel: 'Wallets & Cardholders',
    price: 5400,
    inStock: true,
    isNewArrival: true,
    material: 'Leather',
    materialNote: 'Sample spec: Saddle tan stitched sleeve (editable specification).',
    shortDescription: 'Warm saddle-brown slim carry crafted for light daily travel.',
    description:
      'Designed for men who prefer carrying only the cards and folded bills they actually reach for. Warm saddle tones soften the carry while clean folded seams keep edges trim.',
    highlights: [
      'Reduced thickness tailored for front-pocket comfort',
      'Clean saddle brown finish with crisp edge paint',
      'Quick center sleeve for folded notes or receipts',
    ],
    specifications: [
      { label: 'Format', value: 'Slim front-pocket wallet' },
      { label: 'Tone', value: 'Saddle brown' },
      { label: 'Capacity', value: '4–6 cards + folded notes (sample)' },
    ],
    careInstructions: 'Avoid overstuffing slots to preserve the slim profile. Store away from moisture.',
    variants: ['Saddle Brown', 'Dark Espresso'],
    variantLabel: 'Color',
    images: [
      { src: MEDIA_ASSETS.wallets, objectPosition: '50% 80%', scale: 1.5, origin: '50% 80%' },
      { src: MEDIA_ASSETS.wallets, objectPosition: '50% 50%', scale: 1.0 },
    ],
    keywords: ['front pocket', 'minimalist', 'wallet', 'tan', 'saddle brown'],
    bundleWith: ['ey-03', 'bt-02'],
  },
  {
    id: 'wl-04',
    slug: 'premium-leather-passport-holder',
    sku: 'ZR-WL-204',
    name: 'Structured Passport Holder',
    category: 'wallets-cardholders',
    categoryLabel: 'Wallets & Cardholders',
    price: 6200,
    inStock: true,
    material: 'Leather',
    materialNote: 'Sample spec: Warm brown travel sleeve (update material details upon supplier verification).',
    shortDescription: 'Calm travel companion sized for a passport, boarding pass, and cards.',
    description:
      'Keep key travel documents together through check-in queues without fumbling through coat pockets. Minimal internal architecture keeps the sleeve thin enough for any carry-on organizer.',
    highlights: [
      'Sized for standard international passport dimensions',
      'Dedicated inner slips for boarding passes and transit cards',
      'Clean exterior free from bulky metallic logos',
    ],
    specifications: [
      { label: 'Format', value: 'Folded passport & document sleeve' },
      { label: 'Color', value: 'Warm saddle brown' },
      { label: 'Use Case', value: 'Business and international travel' },
    ],
    careInstructions: 'Wipe with a soft dry cloth after travel. Keep inside luggage sleeve to prevent scuffs.',
    images: [
      { src: MEDIA_ASSETS.wallets, objectPosition: '49% 74%', scale: 1.25, origin: '49% 74%', filterClass: 'contrast-[1.04]' },
      { src: MEDIA_ASSETS.wallets, objectPosition: '50% 50%', scale: 1.0 },
    ],
    keywords: ['passport holder', 'travel', 'document wallet', 'gift'],
    bundleWith: ['ey-05', 'w-04'],
  },
  {
    id: 'wl-05',
    slug: 'executive-cardholder',
    sku: 'ZR-WL-205',
    name: 'Executive Cardholder',
    category: 'wallets-cardholders',
    categoryLabel: 'Wallets & Cardholders',
    price: 4600,
    inStock: true,
    material: 'Leather',
    materialNote: 'Sample spec: Matte charcoal/black slim cardholder.',
    shortDescription: 'Refined slim sleeve built for business cards and core payment cards.',
    description:
      'An understated essential for conferences, client lunches, and tailored evening jackets. Its dark matte profile holds essential cards cleanly without disturbing jacket drape.',
    highlights: [
      'Featherweight format ideal for breast pockets',
      'Clean architectural silhouette with zero external branding',
      'Thoughtful choice for corporate gifting',
    ],
    specifications: [
      { label: 'Format', value: 'Vertical/Horizontal card sleeve' },
      { label: 'Color', value: 'Obsidian black / dark charcoal' },
      { label: 'Capacity', value: 'Up to 6 cards (sample)' },
    ],
    careInstructions: 'Keep dry and avoid bending cards tightly inside pockets.',
    images: [
      { src: MEDIA_ASSETS.wallets, objectPosition: '70% 35%', scale: 1.35, origin: '70% 35%' },
      { src: MEDIA_ASSETS.wallets, objectPosition: '32% 32%', scale: 1.25, origin: '32% 32%' },
    ],
    keywords: ['executive', 'cardholder', 'corporate gift', 'slim'],
    bundleWith: ['bt-04', 'bt-05'],
  },
  {
    id: 'wl-06',
    slug: 'classic-mens-leather-wallet',
    sku: 'ZR-WL-206',
    name: "Classic Men's Wallet",
    category: 'wallets-cardholders',
    categoryLabel: 'Wallets & Cardholders',
    price: 7200,
    inStock: true,
    material: 'Leather',
    materialNote: 'Sample spec: Dark brown grained finish (verify material specification before launch).',
    shortDescription: 'Timeless everyday grain wallet crafted for generous daily capacity.',
    description:
      'A classic everyday staple combining a richly textured dark espresso exterior with straightforward internal organization. Built for men who prefer dependable space without sacrificing quiet visual polish.',
    highlights: [
      'Tactile pebble-grain finish masks light daily handling',
      'Generous full-width bill section suited for PKR notes',
      'Reinforced corner stitching',
    ],
    specifications: [
      { label: 'Format', value: 'Traditional bi-fold' },
      { label: 'Tone', value: 'Deep espresso' },
      { label: 'Packaging', value: 'Presentation box included' },
    ],
    careInstructions: 'Allow to air-dry naturally if exposed to light rain. Do not place near direct heat.',
    images: [
      { src: MEDIA_ASSETS.hero, objectPosition: '32% 58%', scale: 1.45, origin: '32% 58%' },
      { src: MEDIA_ASSETS.giftSet, objectPosition: '66% 36%', scale: 1.6, origin: '66% 36%' },
    ],
    keywords: ['classic wallet', 'brown', 'espresso', 'men wallet', 'pkr'],
    bundleWith: ['bt-03', 'w-01'],
  },

  // COLLECTION 03: SUNGLASSES & EYEWEAR (5)
  {
    id: 'ey-01',
    slug: 'mens-polarized-sunglasses',
    sku: 'ZR-EY-301',
    name: "Men's Square Tortoise Sunglasses",
    category: 'sunglasses-eyewear',
    categoryLabel: 'Sunglasses & Eyewear',
    price: 9200,
    originalPrice: 11200,
    inStock: true,
    isBestSeller: true,
    isFeatured: true,
    material: 'Acetate',
    materialNote: 'Sample spec: Tortoiseshell acetate-style frame. Confirm polarized/UV rating prior to marketing technical claims.',
    shortDescription: 'Sculpted dark tortoise frames balanced with metallic bridge detailing.',
    description:
      'Blending warm tortoiseshell patterning with crisp smoke lenses, this square frame offers relaxed authority across bright daytime commutes and weekend drives. Refined temple pins keep the profile disciplined.',
    highlights: [
      'Balanced keyhole bridge adds structural lightness',
      'Dark smoke lenses pair easily with neutral attire',
      'Includes protective storage pouch and cleaning cloth',
    ],
    specifications: [
      { label: 'Frame Material', value: 'Acetate-style finish (editable)' },
      { label: 'Frame Shape', value: 'Structured square' },
      { label: 'Note', value: 'Verify polarization/UV ratings with supplier' },
    ],
    careInstructions: 'Clean lenses exclusively with the supplied microfiber cloth. Store inside a hard case.',
    variants: ['Dark Tortoise', 'Matte Black'],
    variantLabel: 'Frame Tone',
    images: [
      { src: MEDIA_ASSETS.eyewear, objectPosition: '28% 52%', scale: 1.45, origin: '28% 52%' },
      { src: MEDIA_ASSETS.hero, objectPosition: '50% 35%', scale: 1.35, origin: '50% 35%' },
    ],
    keywords: ['sunglasses', 'square', 'tortoise', 'eyewear', 'acetate'],
    bundleWith: ['ey-05', 'wl-02'],
  },
  {
    id: 'ey-02',
    slug: 'classic-aviator-sunglasses',
    sku: 'ZR-EY-302',
    name: 'Classic Aviator Sunglasses',
    category: 'sunglasses-eyewear',
    categoryLabel: 'Sunglasses & Eyewear',
    price: 8600,
    inStock: true,
    isBestSeller: true,
    material: 'Stainless Steel',
    materialNote: 'Sample spec: Brushed gunmetal frame with dark tinted lenses.',
    shortDescription: 'Refined double-bridge aviator finished in brushed gunmetal.',
    description:
      'A disciplined take on an enduring menswear silhouette. Thin gunmetal temples keep the frame remarkably light while adjustable nose pads provide steady all-day balance.',
    highlights: [
      'Understated brushed gunmetal rather than glossy chrome',
      'Slim double-bridge silhouette with balanced drop lenses',
      'Adjustable nose pads for personalized fit',
    ],
    specifications: [
      { label: 'Frame Finish', value: 'Brushed gunmetal metal' },
      { label: 'Lens Tint', value: 'Muted dark grey' },
      { label: 'Style', value: 'Classic aviator' },
    ],
    careInstructions: 'Avoid placing lenses face-down on hard surfaces. Store securely in a protective case.',
    variants: ['Brushed Gunmetal', 'Dark Pewter'],
    variantLabel: 'Frame Finish',
    images: [
      { src: MEDIA_ASSETS.eyewear, objectPosition: '68% 64%', scale: 1.5, origin: '68% 64%' },
      { src: MEDIA_ASSETS.giftSet, objectPosition: '66% 72%', scale: 1.55, origin: '66% 72%' },
    ],
    keywords: ['aviator', 'sunglasses', 'gunmetal', 'metal frame', 'driving'],
    bundleWith: ['ey-05', 'w-03'],
  },
  {
    id: 'ey-03',
    slug: 'modern-square-sunglasses',
    sku: 'ZR-EY-303',
    name: 'Modern Square Sunglasses',
    category: 'sunglasses-eyewear',
    categoryLabel: 'Sunglasses & Eyewear',
    price: 9800,
    inStock: true,
    isNewArrival: true,
    material: 'Acetate',
    materialNote: 'Sample spec: Architectural acetate-style square frame.',
    shortDescription: 'Clean-lined everyday sunglasses designed for sharp tailoring and knitwear.',
    description:
      'With slightly tapered rims and subtle metallic corner accents, this square silhouette flatters round and oval face shapes while maintaining an understated, effortless presence.',
    highlights: [
      'Substantial yet balanced temple weighting',
      'Crisp straight browline for architectural definition',
      'Pairs naturally with monochrome and earth-tone wardrobes',
    ],
    specifications: [
      { label: 'Shape', value: 'Modern square' },
      { label: 'Material Theme', value: 'Acetate finish' },
      { label: 'Includes', value: 'Protective case & cloth' },
    ],
    careInstructions: 'Do not leave exposed on sunlit car dashboards to prevent frame warping.',
    images: [
      { src: MEDIA_ASSETS.hero, objectPosition: '50% 34%', scale: 1.45, origin: '50% 34%' },
      { src: MEDIA_ASSETS.eyewear, objectPosition: '28% 50%', scale: 1.35, origin: '28% 50%' },
    ],
    keywords: ['modern square', 'sunglasses', 'acetate', 'new arrival'],
    bundleWith: ['wl-03', 'ey-05'],
  },
  {
    id: 'ey-04',
    slug: 'blue-light-blocking-glasses',
    sku: 'ZR-EY-304',
    name: 'Desk & Screen Eyewear',
    category: 'sunglasses-eyewear',
    categoryLabel: 'Sunglasses & Eyewear',
    price: 6900,
    inStock: true,
    material: 'Acetate',
    materialNote: 'Sample spec: Clear non-prescription optical-style frame. Verify lens coating specs before making filtration claims.',
    shortDescription: 'Lightweight optical-inspired frame designed for focused studio and desk hours.',
    description:
      'Created for long working days between laptops and meetings, this refined square frame pairs clean proportions with clear everyday lenses and comfortable sculpted temples.',
    highlights: [
      'Balanced weight suitable for extended desk wear',
      'Versatile clear-lens profile ready for custom optical fitting',
      'Subtle hinge detailing with zero flashy logos',
    ],
    specifications: [
      { label: 'Lens Type', value: 'Clear demo / confirm blue-light coating' },
      { label: 'Frame Style', value: 'Square optical' },
      { label: 'Tone', value: 'Dark tortoise' },
    ],
    careInstructions: 'Use mild lens spray and microfiber cloth only; avoid paper towels.',
    images: [
      { src: MEDIA_ASSETS.eyewear, objectPosition: '30% 48%', scale: 1.5, origin: '30% 48%', filterClass: 'saturate-[0.8] brightness-[1.04]' },
      { src: MEDIA_ASSETS.eyewear, objectPosition: '50% 50%', scale: 1.0 },
    ],
    keywords: ['blue light', 'glasses', 'desk', 'office', 'optical'],
    bundleWith: ['wl-05', 'ey-05'],
  },
  {
    id: 'ey-05',
    slug: 'foldable-premium-eyewear-case',
    sku: 'ZR-EY-305',
    name: 'Foldable Eyewear Case',
    category: 'sunglasses-eyewear',
    categoryLabel: 'Sunglasses & Eyewear',
    price: 3400,
    inStock: true,
    material: 'Leather',
    materialNote: 'Sample spec: Matte charcoal stitched exterior with soft inner lining.',
    shortDescription: 'Snap-button charcoal sleeve crafted to guard frames inside work bags.',
    description:
      'A sleek alternative to bulky clamshell boxes. Finished with a clean matte exterior and smooth snap closure, this structured pouch protects lenses without taking unnecessary space in a briefcase.',
    highlights: [
      'Secure low-profile snap button closure',
      'Soft interior lining protects dark tinted lenses',
      'Slim architectural contour fits neatly in carry-ons',
    ],
    specifications: [
      { label: 'Color', value: 'Matte charcoal' },
      { label: 'Closure', value: 'Brushed metal snap' },
      { label: 'Compatibility', value: 'Fits most standard sunglasses & frames' },
    ],
    careInstructions: 'Wipe exterior lightly with a damp cloth and dry promptly.',
    images: [
      { src: MEDIA_ASSETS.eyewear, objectPosition: '76% 36%', scale: 1.55, origin: '76% 36%' },
      { src: MEDIA_ASSETS.eyewear, objectPosition: '50% 50%', scale: 1.0 },
    ],
    keywords: ['eyewear case', 'sunglasses case', 'foldable', 'charcoal', 'travel'],
    bundleWith: ['ey-01', 'ey-02'],
  },

  // COLLECTION 04: BELTS & FORMAL ACCENTS (6)
  {
    id: 'bt-01',
    slug: 'reversible-leather-belt',
    sku: 'ZR-BT-401',
    name: 'Reversible Leather Belt',
    category: 'belts-formal-accents',
    categoryLabel: 'Belts & Formal Accents',
    price: 7400,
    originalPrice: 8800,
    inStock: true,
    isBestSeller: true,
    isFeatured: true,
    material: 'Leather',
    materialNote: 'Sample spec: Two-tone espresso & black strap with swivel buckle (editable leather grade).',
    shortDescription: 'Rotating brushed gunmetal buckle linking dark brown and matte black straps.',
    description:
      'One thoughtfully engineered belt covering every dress shoe in your wardrobe. Twist the brushed gunmetal buckle smoothly to alternate between rich espresso brown and sharp black without removing the belt from your trousers.',
    highlights: [
      'Swivel buckle transitions seamlessly from black to espresso',
      'Fine perimeter stitching with clean matte edge finishing',
      'Practical single-belt solution for business travel',
    ],
    specifications: [
      { label: 'Strap Width', value: '32–34 mm (editable)' },
      { label: 'Reversible Sides', value: 'Espresso Brown / Matte Black' },
      { label: 'Buckle Finish', value: 'Brushed gunmetal' },
    ],
    careInstructions: 'Hang straight or coil loosely after wear. Keep away from prolonged dampness.',
    variants: ['32"', '34"', '36"', '38"', '40"'],
    variantLabel: 'Waist Size',
    hasSizeGuide: true,
    images: [
      { src: MEDIA_ASSETS.belts, objectPosition: '42% 52%', scale: 1.2, origin: '42% 52%' },
      { src: MEDIA_ASSETS.belts, objectPosition: '50% 50%', scale: 1.0 },
    ],
    keywords: ['reversible belt', 'leather belt', 'brown', 'black', 'formal belt'],
    bundleWith: ['wl-02', 'bt-04'],
  },
  {
    id: 'bt-02',
    slug: 'automatic-ratchet-belt',
    sku: 'ZR-BT-402',
    name: 'Automatic Ratchet Belt',
    category: 'belts-formal-accents',
    categoryLabel: 'Belts & Formal Accents',
    price: 7900,
    inStock: true,
    isNewArrival: true,
    material: 'Leather',
    materialNote: 'Sample spec: Hole-free track buckle system (verify strap material before launch).',
    shortDescription: 'Micro-adjustable track buckle delivering a crisp, hole-free dress line.',
    description:
      'Engineered without visible perforations, the ratchet track adjusts smoothly in fine increments for consistent comfort from morning commutes through long evening dinners.',
    highlights: [
      'Clean hole-free silhouette stays sharp over time',
      'Hidden inner track enables subtle micro-adjustments',
      'Sleek brushed metal buckle face',
    ],
    specifications: [
      { label: 'Mechanism', value: 'Automatic click-track ratchet' },
      { label: 'Color', value: 'Black / Espresso option' },
      { label: 'Sizing', value: 'Confirm trim-to-fit length guidance' },
    ],
    careInstructions: 'Release buckle latch gently before unfastening. Coil loosely for storage.',
    variants: ['32"', '34"', '36"', '38"', '40"'],
    variantLabel: 'Waist Size',
    hasSizeGuide: true,
    images: [
      { src: MEDIA_ASSETS.belts, objectPosition: '40% 55%', scale: 1.35, origin: '40% 55%', filterClass: 'contrast-[1.06] saturate-[0.75]' },
      { src: MEDIA_ASSETS.giftSet, objectPosition: '36% 68%', scale: 1.55, origin: '36% 68%' },
    ],
    keywords: ['ratchet belt', 'automatic belt', 'dress belt', 'holeless'],
    bundleWith: ['wl-03', 'bt-05'],
  },
  {
    id: 'bt-03',
    slug: 'classic-formal-belt',
    sku: 'ZR-BT-403',
    name: 'Classic Formal Belt',
    category: 'belts-formal-accents',
    categoryLabel: 'Belts & Formal Accents',
    price: 6400,
    inStock: true,
    material: 'Leather',
    materialNote: 'Sample spec: Traditional pin-buckle dress belt.',
    shortDescription: 'Disciplined dark espresso dress belt anchored by a clean pin buckle.',
    description:
      'A timeless tailoring staple built without excess ornamentation. Its slim rectangular buckle and dark espresso strap pair quietly with wool trousers, chinos, and formal shalwar-waistcoat styling.',
    highlights: [
      'Slim buckle sits flat under suit jackets',
      'Evenly spaced adjustment holes with clean finish',
      'Versatile width suited for formal belt loops',
    ],
    specifications: [
      { label: 'Buckle Type', value: 'Classic single-prong pin' },
      { label: 'Finish', value: 'Brushed steel tone' },
      { label: 'Strap Color', value: 'Dark espresso' },
    ],
    careInstructions: 'Remove from trousers after wear and store flat or hanging vertically.',
    variants: ['32"', '34"', '36"', '38"', '40"'],
    variantLabel: 'Waist Size',
    hasSizeGuide: true,
    images: [
      { src: MEDIA_ASSETS.giftSet, objectPosition: '35% 68%', scale: 1.65, origin: '35% 68%' },
      { src: MEDIA_ASSETS.belts, objectPosition: '42% 52%', scale: 1.15, origin: '42% 52%' },
    ],
    keywords: ['classic belt', 'formal', 'pin buckle', 'suit belt'],
    bundleWith: ['wl-06', 'w-03'],
  },
  {
    id: 'bt-04',
    slug: 'stainless-steel-tie-clip',
    sku: 'ZR-BT-404',
    name: 'Stainless Steel Tie Clip',
    category: 'belts-formal-accents',
    categoryLabel: 'Belts & Formal Accents',
    price: 2900,
    inStock: true,
    material: 'Stainless Steel',
    materialNote: 'Sample spec: Brushed linear tie bar in steel-tone finish.',
    shortDescription: 'Brushed architectural tie bar for clean, composed collar lines.',
    description:
      'A subtle linear accent engineered to anchor silk or knit ties securely without creasing the fabric. The matte brushed surface resists distracting glare under boardroom or event lighting.',
    highlights: [
      'Subtle satin finish resists fingerprints',
      'Balanced spring tension keeps ties neatly aligned',
      'Fits standard and slim tie widths cleanly',
    ],
    specifications: [
      { label: 'Finish', value: 'Brushed silver steel tone' },
      { label: 'Length', value: 'Approx. 55 mm (editable)' },
      { label: 'Packaging', value: 'Velvet-lined presentation box' },
    ],
    careInstructions: 'Wipe with a soft dry cloth after wear and keep inside its box.',
    images: [
      { src: MEDIA_ASSETS.belts, objectPosition: '77% 79%', scale: 1.8, origin: '77% 79%' },
      { src: MEDIA_ASSETS.belts, objectPosition: '50% 50%', scale: 1.0 },
    ],
    keywords: ['tie clip', 'tie bar', 'formal', 'stainless steel', 'wedding'],
    bundleWith: ['bt-05', 'bt-01'],
  },
  {
    id: 'bt-05',
    slug: 'executive-cufflink-set',
    sku: 'ZR-BT-405',
    name: 'Executive Cufflink Set',
    category: 'belts-formal-accents',
    categoryLabel: 'Belts & Formal Accents',
    price: 4200,
    inStock: true,
    isBestSeller: true,
    material: 'Stainless Steel',
    materialNote: 'Sample spec: Circular radial-brushed steel-tone cufflinks.',
    shortDescription: 'Radial-brushed round cufflinks designed for French-cuff refinement.',
    description:
      'Clean circular faces featuring subtle concentric brushing elevate crisp white shirts without ostentatious sparkle. Equipped with smooth swivel T-bar closures for quick dressing.',
    highlights: [
      'Timeless circular geometry with radial satin polish',
      'Reliable swivel-back fastening for easy solo wear',
      'Supplied ready for formal gifting',
    ],
    specifications: [
      { label: 'Set Includes', value: '1 pair (2 cufflinks)' },
      { label: 'Finish', value: 'Brushed silver steel tone' },
      { label: 'Closure', value: 'Swivel T-bar' },
    ],
    careInstructions: 'Store separated inside box compartments to maintain brushed finish.',
    images: [
      { src: MEDIA_ASSETS.belts, objectPosition: '83% 63%', scale: 1.75, origin: '83% 63%' },
      { src: MEDIA_ASSETS.belts, objectPosition: '50% 50%', scale: 1.0 },
    ],
    keywords: ['cufflinks', 'formal', 'wedding', 'french cuff', 'executive'],
    bundleWith: ['bt-04', 'w-03'],
  },
  {
    id: 'bt-06',
    slug: 'premium-formal-accessories-set',
    sku: 'ZR-BT-406',
    name: 'Formal Accents Duo Set',
    category: 'belts-formal-accents',
    categoryLabel: 'Belts & Formal Accents',
    price: 6500,
    originalPrice: 7100,
    inStock: true,
    material: 'Stainless Steel',
    materialNote: 'Sample spec: Coordinated tie clip and radial-brushed cufflinks.',
    shortDescription: 'Matching brushed tie bar and cufflink pairing housed in a keepsake box.',
    description:
      'Coordinated metallic hardware takes the guesswork out of formal dressing. Presented together inside a dark lined box, this pairing is an effortless upgrade for weddings, milestone dinners, and executive gifting.',
    highlights: [
      'Matching radial-brushed finishes across both pieces',
      'Arrives in a clean dark gift box ready for presentation',
      'Ideal companion for dark charcoal, navy, or black suiting',
    ],
    specifications: [
      { label: 'Contents', value: '1 Tie Bar + 1 Pair of Cufflinks' },
      { label: 'Finish', value: 'Brushed steel tone' },
      { label: 'Box', value: 'Matte dark presentation box' },
    ],
    careInstructions: 'Store pieces in their individual box slots after every event.',
    images: [
      { src: MEDIA_ASSETS.belts, objectPosition: '78% 70%', scale: 1.5, origin: '78% 70%' },
      { src: MEDIA_ASSETS.belts, objectPosition: '50% 50%', scale: 1.0 },
    ],
    keywords: ['formal set', 'tie clip', 'cufflinks', 'gift set', 'wedding'],
    bundleWith: ['bt-01', 'w-03'],
  },
];

export const GIFT_SETS: GiftSet[] = [
  {
    id: 'gs-01',
    slug: 'watch-and-wallet-gift-set',
    sku: 'ZR-GS-01',
    name: 'The Essential Pair',
    subtitle: 'Classic Watch + Espresso Bi-Fold Wallet',
    contents: [
      "Classic Men's Quartz Watch",
      'Classic Bi-Fold Leather Wallet',
      'Matte charcoal keepsake box',
    ],
    price: 19500,
    originalPrice: 21300,
    packagingInfo: 'Foam-molded dark suede interior inside a rigid linen-textured box.',
    image: { src: MEDIA_ASSETS.hero, objectPosition: '48% 58%' },
    productIds: ['w-01', 'wl-02'],
  },
  {
    id: 'gs-02',
    slug: 'wallet-and-belt-gift-set',
    sku: 'ZR-GS-02',
    name: 'The Daily Foundation',
    subtitle: 'Classic Wallet + Reversible Belt',
    contents: [
      'Classic Bi-Fold Leather Wallet',
      'Reversible Leather Belt',
      'Gift-ready rigid presentation box',
    ],
    price: 12900,
    originalPrice: 14200,
    packagingInfo: 'Includes dust sleeve and clean tissue wrapping for direct gifting.',
    image: { src: MEDIA_ASSETS.belts, objectPosition: '46% 52%' },
    productIds: ['wl-02', 'bt-01'],
  },
  {
    id: 'gs-03',
    slug: 'executive-accessories-set',
    sku: 'ZR-GS-03',
    name: 'The Executive Suite',
    subtitle: 'Black Dial Watch + Cufflinks + Tie Clip',
    contents: [
      'Black Dial Business Watch',
      'Executive Cufflink Set',
      'Stainless Steel Tie Clip',
    ],
    price: 23500,
    originalPrice: 25600,
    packagingInfo: 'Presented in a structured charcoal gift chest tailored for formal occasions.',
    image: { src: MEDIA_ASSETS.watches, objectPosition: '50% 52%' },
    productIds: ['w-03', 'bt-05', 'bt-04'],
  },
  {
    id: 'gs-04',
    slug: 'watch-and-sunglasses-set',
    sku: 'ZR-GS-04',
    name: 'The Weekend Edit',
    subtitle: 'Minimalist Watch + Aviator Sunglasses',
    contents: [
      'Minimalist Stainless Steel Watch',
      'Classic Aviator Sunglasses',
      'Foldable Eyewear Case',
    ],
    price: 26200,
    originalPrice: 28900,
    packagingInfo: 'Balanced travel-ready gift presentation with protective compartments.',
    image: { src: MEDIA_ASSETS.eyewear, objectPosition: '50% 52%' },
    productIds: ['w-02', 'ey-02', 'ey-05'],
  },
  {
    id: 'gs-05',
    slug: 'complete-gentleman-gift-box',
    sku: 'ZR-GS-05',
    name: 'The Complete Gentleman Box',
    subtitle: 'Watch + Wallet + Belt + Aviator Sunglasses',
    contents: [
      'Black Dial Business Watch',
      'Classic Bi-Fold Leather Wallet',
      'Classic Formal Belt',
      'Classic Aviator Sunglasses',
    ],
    price: 36500,
    originalPrice: 40300,
    packagingInfo:
      'Signature four-compartment matte charcoal linen box with soft suede lining.',
    image: { src: MEDIA_ASSETS.giftSet, objectPosition: '50% 50%' },
    productIds: ['w-03', 'wl-02', 'bt-03', 'ey-02'],
  },
];

/**
 * SAMPLE TESTIMONIALS
 * Clearly labeled in the UI as illustrative development previews.
 * Replace with verified customer feedback before public store launch.
 */
export const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    id: 't-01',
    name: 'Hamza Tariq',
    city: 'Lahore',
    productPurchased: 'The Complete Gentleman Box',
    quote:
      'The presentation felt genuinely thoughtful right out of the shipping box. Every item matches well without looking overly flashy—ideal for gifting to my brother.',
    note: 'Sample preview review',
  },
  {
    id: 't-02',
    name: 'Saad Mahmood',
    city: 'Karachi',
    productPurchased: 'Reversible Leather Belt',
    quote:
      'Switching between espresso and black makes business travel far simpler. The brushed gunmetal buckle looks calm and sharp with both dark suits and chinos.',
    note: 'Sample preview review',
  },
  {
    id: 't-03',
    name: 'Bilal Ahmed',
    city: 'Islamabad',
    productPurchased: "Classic Men's Quartz Watch",
    quote:
      'Clean dial, restrained proportions, and it slides cleanly beneath a dress cuff. Exactly the understated look I had been struggling to find locally.',
    note: 'Sample preview review',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Orders',
    question: 'How can I place an order?',
    answer:
      'Browse the collection, select your preferred piece or gift set, and add it to your bag. You can review your selection inside the cart drawer or dedicated cart page, then proceed to the checkout form. You can also message us directly on WhatsApp (+92 3217773256) for personal ordering assistance.',
  },
  {
    id: 'faq-2',
    category: 'Shipping',
    question: 'Do you deliver across Pakistan?',
    answer:
      'Yes. Our storefront is structured for nationwide delivery across major and regional cities in Pakistan including Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, and Quetta. Qualifying orders above PKR 15,000 receive complimentary standard delivery; orders below incur a flat PKR 350 rate.',
  },
  {
    id: 'faq-3',
    category: 'Payments',
    question: 'What payment methods are available?',
    answer:
      'The checkout interface is prepared for Cash on Delivery, Bank Transfer, JazzCash, and Easypaisa. Note: in this preview storefront, payment processing is not connected—no real payment is collected and live methods should be confirmed by the store before launch.',
  },
  {
    id: 'faq-4',
    category: 'Gifting',
    question: 'Can I purchase gift sets?',
    answer:
      'Yes. Our curated Gift Sets pair complementary watches, wallets, belts, sunglasses, and formal accents inside matte charcoal presentation boxes. Visit the Gift Sets collection to add complete bundles directly to your bag with built-in bundle savings.',
  },
  {
    id: 'faq-5',
    category: 'Shipping',
    question: 'How can I track my order?',
    answer:
      'Once live fulfillment is connected, dispatch confirmation and courier tracking references will be shared via SMS, email, or WhatsApp. In the meantime, you can contact customer care directly on WhatsApp with your reference number.',
  },
  {
    id: 'faq-6',
    category: 'Returns',
    question: 'What is your return policy?',
    answer:
      'Unworn items in their original packaging with tags and protective films intact are eligible for exchange or return review under the store policy configured at launch. Please review the Shipping & Returns page or contact support for sizing assistance before ordering belts.',
  },
  {
    id: 'faq-7',
    category: 'Support',
    question: 'How can I contact customer support?',
    answer:
      'Reach us immediately via the floating WhatsApp button (+92 3217773256), send a message through the Contact Us page, or consult the FAQ support panel in the bottom-right corner for quick answers.',
  },
];

export const CHATBOT_PRESETS: Array<{ question: string; answer: string }> = [
  {
    question: 'How can I place an order?',
    answer:
      'Select any product or gift set, click "Add to Bag," and open Checkout when ready. You can also place an inquiry directly through WhatsApp at +92 3217773256.',
  },
  {
    question: 'What payment options are available?',
    answer:
      'This storefront UI is prepared for Cash on Delivery, Bank Transfer, JazzCash, and Easypaisa. Payment gateways are not connected in this frontend preview.',
  },
  {
    question: 'Do you offer Cash on Delivery?',
    answer:
      'Cash on Delivery is prepared as the primary option for Pakistan orders once store fulfillment is activated.',
  },
  {
    question: 'How long does delivery take?',
    answer:
      'Standard delivery targets nationwide coverage across Pakistan (typically 2–4 working days for major cities and 4–6 days for other regions once live couriers are enabled).',
  },
  {
    question: 'How do I track my order?',
    answer:
      'Live courier tracking links are sent after order dispatch. For order updates in the live store, message our team on WhatsApp (+92 3217773256).',
  },
  {
    question: 'What is your return policy?',
    answer:
      'Items kept unused in original packaging may be submitted for exchange or return review. Visit our Shipping & Returns page for full guidelines.',
  },
  {
    question: 'Can I order a gift set?',
    answer:
      'Yes! Explore "Gift Sets" in the navigation menu to browse 5 curated presentation boxes pairing watches, wallets, belts, eyewear, and formal accents.',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}
