export const MEDIA = {
  heroInterior: '/src/assets/images/hero_cafe_interior_1795796118416.jpg',
  philosophyPourOver: '/src/assets/images/philosophy_pour_over_1795796118724.jpg',
  artEspresso: '/src/assets/images/art_espresso_extraction_1795796119830.jpg',
  menuSignature: '/src/assets/images/menu_signature_coffee_1795796120156.jpg',
  menuMatcha: '/src/assets/images/menu_ceremonial_matcha_1795796120811.jpg',
  menuPastry: '/src/assets/images/menu_artisan_pastry_1795796121615.jpg',
  spaceSalon: '/src/assets/images/space_architectural_salon_1795796121359.jpg',
  galleryDessert: '/src/assets/images/gallery_artisan_dessert_1795796121748.jpg',
  finalTwilight: '/src/assets/images/final_moment_twilight_1795796122324.jpg',
  menuTea: '/src/assets/images/menu_artisan_tea_1795796140357.jpg',
  menuIced: '/src/assets/images/menu_iced_coffee_1795796141650.jpg',
  spaceDetail: '/src/assets/images/space_stone_detail_1795796166587.jpg',
} as const;

export type MenuCategory =
  | 'All'
  | 'Espresso'
  | 'Signature Coffee'
  | 'Iced Coffee'
  | 'Matcha'
  | 'Artisan Tea'
  | 'Fresh Pastries'
  | 'Signature Desserts';

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Espresso',
  'Signature Coffee',
  'Iced Coffee',
  'Matcha',
  'Artisan Tea',
  'Fresh Pastries',
  'Signature Desserts',
];

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  description: string;
  originNote: string;
  tastingNotes: string;
  price: number;
  image: string;
  preparation: string;
  pairing: string;
}

export const SAMPLE_MENU_ITEMS: MenuItem[] = [
  {
    id: 'esp-01',
    name: 'No. 01 Reserve Espresso',
    category: 'Espresso',
    description:
      'Double ristretto pulled at nine bars through a custom brass grouphead, yielding dense amber crema and silky cocoa structure.',
    originNote: 'Boquete, Panama · 1,750m',
    tastingNotes: 'Dark Cacao · Roasted Hazelnut · Bergamot',
    price: 7.5,
    image: MEDIA.artEspresso,
    preparation: '19.5g dose · 38g yield · 93°C · 29 seconds',
    pairing: 'Valrhona Dark Chocolate Tuile',
  },
  {
    id: 'esp-02',
    name: 'Velvet Flat White',
    category: 'Espresso',
    description:
      'Micro-textured organic meadow milk folded seamlessly over a double shot of our washed Ethiopian heirloom roast.',
    originNote: 'Yirgacheffe, Ethiopia · 2,050m',
    tastingNotes: 'Jasmine Blossom · Caramelized Cream · Stone Fruit',
    price: 8.5,
    image: MEDIA.menuSignature,
    preparation: '18.5g double shot · 60°C micro-foam',
    pairing: '24-Hour Laminated Croissant',
  },
  {
    id: 'sig-01',
    name: 'Smoked Cardamom Cortado',
    category: 'Signature Coffee',
    description:
      'Equal parts precision espresso and steamed Jersey milk infused with crushed green cardamom pods and burnt cedarwood aroma.',
    originNote: 'Huila, Colombia · House Blend',
    tastingNotes: 'Spiced Praline · Sweet Cream · Warm Cedar',
    price: 10.0,
    image: MEDIA.menuSignature,
    preparation: 'Infused tableside under crystal cloche',
    pairing: 'Piedmont Hazelnut Paris-Brest',
  },
  {
    id: 'sig-02',
    name: 'Hand-Poured V60 Geisha',
    category: 'Signature Coffee',
    description:
      'Single-estate washed Geisha brewed to order in handcrafted stoneware, revealing tea-like clarity and lingering floral sweetness.',
    originNote: 'Tarrazú, Costa Rica · 1,900m',
    tastingNotes: 'White Peach · Orange Blossom · Honeyed Tea',
    price: 14.0,
    image: MEDIA.philosophyPourOver,
    preparation: '16g coffee · 260ml mineralized water · 2m 45s',
    pairing: 'Almond & Brown Butter Financier',
  },
  {
    id: 'ice-01',
    name: 'Kyoto Slow-Drip Over Crystal Ice',
    category: 'Iced Coffee',
    description:
      'Extracted drop by drop over twelve hours at cellar temperature and poured over a hand-carved sphere of pure spring ice.',
    originNote: 'Guji, Ethiopia · Natural Process',
    tastingNotes: 'Black Cherry · Cacao Nib · Silky Rum Spice',
    price: 11.5,
    image: MEDIA.menuIced,
    preparation: '12-hour cold extraction · Hand-carved ice sphere',
    pairing: 'Candied Yuzu & Dark Chocolate Tartlet',
  },
  {
    id: 'ice-02',
    name: 'Bergamot Espresso Tonic',
    category: 'Iced Coffee',
    description:
      'Bright single-origin espresso layered gently over botanical quinine tonic water and fresh Calabrian bergamot zest.',
    originNote: 'Nyeri, Kenya · AA Lot',
    tastingNotes: 'Red Currant · Crisp Citrus · Botanical Finish',
    price: 11.0,
    image: MEDIA.menuSignature,
    preparation: 'Chilled crystal highball · Expressed citrus oil',
    pairing: 'Pistachio Madeleine',
  },
  {
    id: 'mat-01',
    name: 'First-Harvest Uji Ceremonial Matcha',
    category: 'Matcha',
    description:
      'Shade-grown first-flush tencha stone-milled in Kyoto, whisked to order with a hundred-prong bamboo chasen in handmade raku ceramic.',
    originNote: 'Uji, Kyoto · Single Cultivar',
    tastingNotes: 'Sweet Umami · Pistachio Cream · Clean Mineral',
    price: 12.0,
    image: MEDIA.menuMatcha,
    preparation: '3g ceremonial grade · 76°C water · Hand-whisked',
    pairing: 'Black Sesame & White Chocolate Sablé',
  },
  {
    id: 'mat-02',
    name: 'Iced Oat Matcha Cloud',
    category: 'Matcha',
    description:
      'Ceremonial Uji matcha suspended over chilled artisanal oat milk and crowned with lightly salted vanilla bean cream.',
    originNote: 'Uji, Kyoto · Shade-Grown',
    tastingNotes: 'Velvet Vanilla · Emerald Tea · Toasted Oat',
    price: 12.5,
    image: MEDIA.menuMatcha,
    preparation: 'Double whisked · Layered over clear block ice',
    pairing: '24-Hour Laminated Croissant',
  },
  {
    id: 'tea-01',
    name: 'Alishan High-Mountain Oolong',
    category: 'Artisan Tea',
    description:
      'Whole-leaf spring harvest from misty Taiwanese terraces, steeped in hand-blown borosilicate glass to preserve orchid aromatics.',
    originNote: 'Chiayi, Taiwan · 1,400m',
    tastingNotes: 'Wild Orchid · Steamed Milk · Alpine Dew',
    price: 11.0,
    image: MEDIA.menuTea,
    preparation: '88°C spring water · Three guided infusions',
    pairing: 'Apricot & Rosemary Galette',
  },
  {
    id: 'tea-02',
    name: 'Darjeeling First Flush Reserve',
    category: 'Artisan Tea',
    description:
      'Delicate muscatel leaves harvested at dawn in the Himalayan foothills, offering luminous amber liquor and brisk floral finesse.',
    originNote: 'Darjeeling, India · Estate Lot',
    tastingNotes: 'Muscat Grape · White Rose · Crisp Almond',
    price: 10.5,
    image: MEDIA.menuTea,
    preparation: '85°C · 3-minute infusion · Brass strainer',
    pairing: 'Lemon Verbena Tart',
  },
  {
    id: 'pas-01',
    name: '24-Hour Cultured Butter Croissant',
    category: 'Fresh Pastries',
    description:
      'Twenty-seven honeycomb layers laminated with Charentes-Poitou AOP cultured butter, baked every morning until shattering crisp.',
    originNote: 'House Viennoiserie · Morning Bake',
    tastingNotes: 'Toasted Brioche · Cultured Butter · Honey Crust',
    price: 7.0,
    image: MEDIA.menuPastry,
    preparation: '72-hour cold fermentation · Stone deck oven',
    pairing: 'No. 01 Reserve Espresso',
  },
  {
    id: 'pas-02',
    name: 'Piedmont Hazelnut Praline Tartlet',
    category: 'Fresh Pastries',
    description:
      'Dark cocoa sablé shell filled with slow-roasted IGP Piedmont hazelnut praline, espresso ganache, and caramelized whole nuts.',
    originNote: 'House Patisserie · Small Batch',
    tastingNotes: 'Roasted Hazelnut · Bittersweet Cocoa · Sea Salt',
    price: 11.5,
    image: MEDIA.menuPastry,
    preparation: 'Hand-tempered chocolate shell · Roasted to order',
    pairing: 'Smoked Cardamom Cortado',
  },
  {
    id: 'des-01',
    name: 'Valrhona & Smoked Espresso Mille-Feuille',
    category: 'Signature Desserts',
    description:
      'Architectural layers of caramelized cacao puff pastry, whipped Guanaja 70% crémeux, smoked espresso diplomat, and champagne gold leaf.',
    originNote: 'Chef Signature · Plated Dessert',
    tastingNotes: '70% Dark Chocolate · Espresso Smoke · Crisp Caramel',
    price: 16.0,
    image: MEDIA.galleryDessert,
    preparation: 'Assembled to order · Chilled dark slate service',
    pairing: 'Kyoto Slow-Drip Over Crystal Ice',
  },
  {
    id: 'des-02',
    name: 'Madagascar Vanilla & Fig Tiramisu',
    category: 'Signature Desserts',
    description:
      'Mascarpone sabayon infused with whole Bourbon vanilla bean over espresso-soaked savoiardi and roasted black mission figs.',
    originNote: 'Evening Salon · Limited Service',
    tastingNotes: 'Bourbon Vanilla · Ripe Fig · Velvet Espresso',
    price: 15.0,
    image: MEDIA.galleryDessert,
    preparation: '24-hour chilled set · Microplane dark cacao finish',
    pairing: 'Alishan High-Mountain Oolong',
  },
];

export interface CoffeeCraftStage {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: { label: string; value: string }[];
  accentHue: number;
}

export const COFFEE_CRAFT_STAGES: CoffeeCraftStage[] = [
  {
    id: 'terroir',
    index: '01',
    title: 'Single-Origin Terroir',
    subtitle: 'High-Altitude Micro-Lots',
    description:
      'We partner directly with family estates above 1,700 meters in Panama, Ethiopia, and Colombia, selecting micro-lots harvested exclusively at peak ruby ripeness.',
    metrics: [
      { label: 'Elevation', value: '1,750–2,100m' },
      { label: 'Cupping Score', value: '89.5+ SCA' },
      { label: 'Harvest', value: 'Hand-Sorted' },
    ],
    accentHue: 0xc5a77d,
  },
  {
    id: 'roast',
    index: '02',
    title: 'Precision Roast Profile',
    subtitle: 'Small-Batch Drum Telemetry',
    description:
      'Every green lot is roasted in five-kilogram batches on cast-iron drums, balancing Maillard sweetness and delicate floral aromatics without masking origin character.',
    metrics: [
      { label: 'Batch Size', value: '5.0 kg' },
      { label: 'Development', value: '13.8%' },
      { label: 'Rest Period', value: '14 Days' },
    ],
    accentHue: 0x8d6344,
  },
  {
    id: 'extraction',
    index: '03',
    title: '93°C Velvet Extraction',
    subtitle: 'Mineral-Balanced Calibration',
    description:
      'Water remineralized to bespoke alkalinity meets precision nine-bar pressure profiling, extracting syrupy crema, clean sweetness, and remarkable clarity in every cup.',
    metrics: [
      { label: 'Temperature', value: '93.0°C' },
      { label: 'Pressure Curve', value: '9.0 Bar' },
      { label: 'Brew Ratio', value: '1 : 1.95' },
    ],
    accentHue: 0xd9d0c3,
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  aspect: 'tall' | 'wide' | 'square';
  specs: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Morning Light on Travertine',
    category: 'Architecture',
    caption: 'Early sunbeams cutting across the monolithic Roman travertine coffee bar.',
    image: MEDIA.heroInterior,
    aspect: 'wide',
    specs: 'Main Bar · Honed Travertine & Aged Brass',
  },
  {
    id: 'gal-02',
    title: 'The Pour Ritual',
    category: 'Barista Craft',
    caption: 'Controlled concentric pour over freshly bloomed single-estate Geisha.',
    image: MEDIA.philosophyPourOver,
    aspect: 'tall',
    specs: 'Filter Counter · 93°C Mineral Water',
  },
  {
    id: 'gal-03',
    title: 'Golden Crema Study',
    category: 'Espresso',
    caption: 'Tiger-striped extraction from our custom brass E61 naked portafilter.',
    image: MEDIA.artEspresso,
    aspect: 'square',
    specs: '19.5g Dose · 29s Extraction',
  },
  {
    id: 'gal-04',
    title: 'Valrhona Mille-Feuille',
    category: 'Patisserie',
    caption: 'Caramelized cacao feuilletage layered with smoked espresso cream and gold leaf.',
    image: MEDIA.galleryDessert,
    aspect: 'tall',
    specs: 'Plated Dessert · Served Daily From Noon',
  },
  {
    id: 'gal-05',
    title: 'Fluted Oak & Sconce Detail',
    category: 'Materiality',
    caption: 'Smoked European oak joinery meeting brushed brass wall luminescence.',
    image: MEDIA.spaceDetail,
    aspect: 'tall',
    specs: 'Material Study · Bespoke Brass & Plaster',
  },
  {
    id: 'gal-06',
    title: 'Kyoto Ice Sphere',
    category: 'Cold Extraction',
    caption: 'Twelve-hour slow-drip coffee cascading over hand-carved crystal ice.',
    image: MEDIA.menuIced,
    aspect: 'square',
    specs: 'Cellar Steeped · Ribbed Crystal',
  },
  {
    id: 'gal-07',
    title: 'The Private Salon',
    category: 'Interiors',
    caption: 'Sculptural oak lounge seating beneath warm recessed architectural cove light.',
    image: MEDIA.spaceSalon,
    aspect: 'wide',
    specs: 'Lounge Wing · Acoustic Limewash',
  },
  {
    id: 'gal-08',
    title: 'Uji Chawan Ceremony',
    category: 'Tea Salon',
    caption: 'First-harvest ceremonial matcha whisked inside handmade black raku stoneware.',
    image: MEDIA.menuMatcha,
    aspect: 'square',
    specs: 'Uji, Kyoto · Bamboo Chasen',
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  visitContext: string;
}

export const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-01',
    quote:
      'Walking through the limestone entrance feels like stepping into a private gallery in Paris. The V60 Geisha and the stillness of the travertine salon are unmatched.',
    author: 'Camille Laurent',
    role: 'Architectural Editor · Sample Guest Review',
    visitContext: 'Morning Tasting Counter',
  },
  {
    id: 'test-02',
    quote:
      'Every detail—from the weight of the fluted stoneware cup to the smoked cardamom cortado—carries the restraint and warmth of true contemporary hospitality.',
    author: 'Kenji Takahashi',
    role: 'Industrial Designer · Sample Guest Review',
    visitContext: 'Afternoon Salon Service',
  },
  {
    id: 'test-03',
    quote:
      'Few cafés treat patisserie and single-origin espresso with equal reverence. Their dark chocolate mille-feuille paired with Kyoto slow-drip is unforgettable.',
    author: 'Elena Vance',
    role: 'Culinary Critic · Sample Guest Review',
    visitContext: 'Evening Dessert Pairing',
  },
];

export interface CafeContactConfig {
  addressLine1: string;
  addressLine2: string;
  phone: string;
  email: string;
  instagram: string;
  hoursWeekdays: string;
  hoursWeekend: string;
}

export const DEFAULT_CONTACT_CONFIG: CafeContactConfig = {
  addressLine1: '18 Rue des Archives (Sample Address)',
  addressLine2: 'Quartier du Marais · Replace with your city',
  phone: '+00 (0)1 42 00 00 00',
  email: 'concierge@maisonsevre.example',
  instagram: '@maisonsevre.example',
  hoursWeekdays: 'Mon – Fri · 07:30 – 19:30',
  hoursWeekend: 'Sat – Sun · 08:30 – 20:30',
};
