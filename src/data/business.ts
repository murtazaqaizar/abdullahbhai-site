export const BUSINESS = {
  name: 'Abdullah Bhai & Sons',
  shortName: 'ABS',
  tagline: 'Industrial & Power Tools · Serai Road, Karachi',
  address: 'Shop # 37-38, Bank Arcade, Serai Road, Karachi',
  phone: '0324-2805289',
  whatsappDigits: '923242805289',
  email: 'hasnainjuzer00@gmail.com',
  hoursPlaceholder: 'Mon–Sat · 10:00 AM – 8:00 PM',
  freeShippingThresholdPkr: 4999,
  // PLACEHOLDER bank details for the client demo: replace with the shop's real account before launch.
  bank: {
    bankName: 'Bank name (to be confirmed)',
    accountTitle: 'Abdullah Bhai & Sons',
    accountNumber: '0000 0000 0000 0000',
    iban: 'PK00 XXXX 0000 0000 0000 0000',
    isPlaceholder: true,
  },
  deliveryCities: ['Karachi', 'Hyderabad', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Sukkur'],
  standardShippingPkr: 350,
  totalDbSkus: 537,
  totalInStockSkus: 362,
} as const;

export function waLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function formatPkr(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString('en-PK')}`;
}

export type BrandName = 'INGCO' | 'WADFOW' | 'TOTAL' | 'FIXTEC';

export interface BrandInfo {
  name: BrandName;
  slug: string;
  dbSkuCount: number;
  tagline: string;
  specialty: string;
}

export const BRANDS: BrandInfo[] = [
  {
    name: 'INGCO',
    slug: 'ingco',
    dbSkuCount: 467,
    tagline: '20V/42V Cordless, Heavy Power & Master Kits',
    specialty:
      'Primary Serai Road stock spanning 20V cordless drills, impact wrenches, rotary hammers, pressure washers, and industrial MMA welders.',
  },
  {
    name: 'WADFOW',
    slug: 'wadfow',
    dbSkuCount: 39,
    tagline: 'Everyday Workshop Hand Tools & Consumables',
    specialty:
      'High-turnover pliers, utility knives, measuring tapes, caulking guns, wire brushes, and insulated gripping tools.',
  },
  {
    name: 'TOTAL',
    slug: 'total',
    dbSkuCount: 23,
    tagline: 'Precision Socket Sets, Wrenches & Power Tools',
    specialty:
      'Drive socket sets, ratcheting crimpers, spirit levels, pipe wrenches, and contractor-grade cordless and corded tools.',
  },
  {
    name: 'FIXTEC',
    slug: 'fixtec',
    dbSkuCount: 8,
    tagline: 'Variable-Speed Grinders, Blowers & Drills',
    specialty:
      'Workshop-tested 4" and 5" variable-speed angle grinders, 400W–600W electric blowers, and 800W rotary hammers.',
  },
];

export type DepartmentSlug =
  | 'cordless-tools'
  | 'power-tools'
  | 'hand-tools'
  | 'tool-sets-kits'
  | 'welding-heavy'
  | 'washers-vacuums'
  | 'air-pneumatic'
  | 'measuring-layout'
  | 'workshop-storage';

export interface DepartmentInfo {
  index: string;
  slug: DepartmentSlug;
  name: string;
  shortName: string;
  description: string;
  coverImg: string;
  featured: boolean;
}

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    index: '01',
    slug: 'cordless-tools',
    name: 'Cordless Tools',
    shortName: 'Cordless',
    description: '20V & 42V brushless impact wrenches, drills, drivers, blowers, and Li-Ion battery packs.',
    coverImg: '/assets/img/photo-f115501138-960.webp',
    featured: true,
  },
  {
    index: '02',
    slug: 'power-tools',
    name: 'Power Tools',
    shortName: 'Power Tools',
    description: 'Variable-speed angle grinders, rotary hammers, electric blowers, impact drills, and soldering irons.',
    coverImg: '/assets/img/photo-f110318096-960.webp',
    featured: true,
  },
  {
    index: '03',
    slug: 'hand-tools',
    name: 'Hand Tools',
    shortName: 'Hand Tools',
    description: 'Combination & diagonal pliers, insulated long-nose pliers, pipe & adjustable wrenches, crimpers, and knives.',
    coverImg: '/assets/img/photo-f11359782-960.webp',
    featured: false,
  },
  {
    index: '04',
    slug: 'tool-sets-kits',
    name: 'Tool Sets & Kits',
    shortName: 'Tool Kits',
    description: '25-pc to 218-pc socket sets, master workshop cases, HSS bit kits, and ratchet screwdriver sets.',
    coverImg: '/assets/img/photo-f147767177-960.webp',
    featured: true,
  },
  {
    index: '05',
    slug: 'welding-heavy',
    name: 'Welding & Heavy Workshop',
    shortName: 'Welding & Heavy',
    description: 'Inverter MMA welding machines, bench drill presses, drywall sanders, and industrial shop machinery.',
    coverImg: '/assets/img/photo-f64292894-960.webp',
    featured: false,
  },
  {
    index: '06',
    slug: 'washers-vacuums',
    name: 'Pressure Washers & Vacuums',
    shortName: 'Washers & Vacs',
    description: '1400W–2000W high-pressure washers and heavy-duty wet/dry workshop vacuum cleaners.',
    coverImg: '/assets/img/photo-f115662545-960.webp',
    featured: false,
  },
  {
    index: '07',
    slug: 'air-pneumatic',
    name: 'Air & Pneumatic Tools',
    shortName: 'Air & Pneumatic',
    description: '1" air impact wrenches, 30L–45L air grease lubricators, and pneumatic workshop tools.',
    coverImg: '/assets/img/photo-f5992018-960.webp',
    featured: false,
  },
  {
    index: '08',
    slug: 'measuring-layout',
    name: 'Measuring & Layout',
    shortName: 'Measuring',
    description: 'Steel measuring tapes (5m & 7.5m), precision spirit levels, and AC/DC digital clamp meters.',
    coverImg: '/assets/img/photo-f84736367-960.webp',
    featured: false,
  },
  {
    index: '09',
    slug: 'workshop-storage',
    name: 'Gardening, Storage & Accessories',
    shortName: 'Storage & Garden',
    description: 'Cordless grass trimmers, workshop tool bags, wire cup brushes, and rotary accessories.',
    coverImg: '/assets/img/photo-f52526433-960.webp',
    featured: false,
  },
];

export function getDepartmentBySlug(slug: string): DepartmentInfo | undefined {
  return DEPARTMENTS.find((d) => d.slug === slug);
}

export function getBrandBySlug(slug: string): BrandInfo | undefined {
  return BRANDS.find((b) => b.slug === slug.toLowerCase());
}
