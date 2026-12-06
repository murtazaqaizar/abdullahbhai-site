import { BrandName, DepartmentSlug, getDepartmentBySlug } from './business';

export type ProductMode = 'retail' | 'sale' | 'quote' | 'oos';
export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface Product {
  code: string;
  slug: string;
  brand: BrandName;
  model: string;
  name: string;
  departmentSlug: DepartmentSlug;
  mode: ProductMode;
  stockStatus: StockStatus;
  pricePkr: number | null;
  compareAtPkr?: number;
  savePct?: number;
  img: string;
  alt: string;
  specs: string[];
  summary: string;
  featured?: boolean;
  flagship?: boolean;
}

/**
 * 40 real SKUs from the Abdullah Bhai & Sons inventory catalog across all 4 brands
 * and 9 storefront departments.
 * NOTE: Private purchase costs (latestCostPaisa) are NEVER exposed. All PKR values
 * below are rounded illustrative demo retail prices pending final owner price list.
 */
export const CATALOG: Product[] = [
  // --- 01. Cordless Tools ---
  {
    code: 'PRD-0381',
    slug: 'ingco-cordless-impact-wrench-550nm-ciwli2055',
    brand: 'INGCO',
    model: 'CIWLI2055',
    name: 'Cordless Impact Wrench 550Nm',
    departmentSlug: 'cordless-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 37500,
    img: '/assets/img/photo-f194714985-960.webp',
    alt: 'Industrial chuck and cordless impact hardware stand-in',
    specs: ['20V Brushless Motor', '550Nm Max Torque', '1/2" Square Drive'],
    summary: 'High-torque 20V brushless cordless impact wrench built for automotive wheel lug nuts and structural steel bolting.',
    featured: true,
    flagship: true,
  },
  {
    code: 'PRD-0234',
    slug: 'ingco-compact-brushless-cordless-drill-55nm-cdli205582',
    brand: 'INGCO',
    model: 'CDLI205582',
    name: 'Compact Brushless Cordless Drill 55Nm',
    departmentSlug: 'cordless-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 15900,
    img: '/assets/img/photo-f115501138-960.webp',
    alt: 'Compact brushless cordless drill driver stand-in',
    specs: ['20V Lithium-Ion', '55Nm Torque', 'Keyless Chuck'],
    summary: 'Compact brushless drill/driver balanced for all-day metal, wood, and installation work.',
    featured: true,
  },
  {
    code: 'PRD-0531',
    slug: 'ingco-cordless-impact-wrench-405nm-ciwli2045',
    brand: 'INGCO',
    model: 'CIWLI2045',
    name: 'Cordless Impact Wrench 405Nm',
    departmentSlug: 'cordless-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 28500,
    img: '/assets/img/photo-f115501138-960.webp',
    alt: 'Cordless 405Nm impact wrench stand-in',
    specs: ['20V Brushless', '405Nm Torque', 'LED Work Light'],
    summary: 'Mid-weight 20V impact wrench for garage suspension work, scaffolding, and site assembly.',
  },
  {
    code: 'PRD-0254',
    slug: 'ingco-cordless-screwdriver-4v-csdli0458',
    brand: 'INGCO',
    model: 'CSDLI0458',
    name: 'Cordless Screwdriver 4V USB-C',
    departmentSlug: 'cordless-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 4200,
    img: '/assets/img/photo-f115501138-960.webp',
    alt: 'Compact 4V cordless screwdriver stand-in',
    specs: ['4V Li-Ion', '1/4" Hex Chuck', 'Compact Pocket Body'],
    summary: 'Lightweight 4V cordless precision driver for electrical panels, cabinetry, and appliance servicing.',
  },
  {
    code: 'PRD-0364',
    slug: 'ingco-lithium-ion-battery-pack-fbli20011',
    brand: 'INGCO',
    model: 'FBLI20011',
    name: '20V Lithium-Ion Battery Pack 2.0Ah',
    departmentSlug: 'cordless-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 5200,
    img: '/assets/img/photo-f5992018-960.webp',
    alt: 'Battery and internal power assembly stand-in',
    specs: ['20V Share Platform', '2.0Ah Li-Ion', 'LED Charge Gauge'],
    summary: 'Compatible across the INGCO P20S 20V cordless ecosystem.',
  },
  {
    code: 'PRD-0012',
    slug: 'total-cordless-blower-20v-tabli200281',
    brand: 'TOTAL',
    model: 'TABLI200281',
    name: 'Cordless Workshop Blower 20V',
    departmentSlug: 'cordless-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 8400,
    img: '/assets/img/photo-f110318096-960.webp',
    alt: 'Cordless blower workshop tool stand-in',
    specs: ['20V P20S Platform', 'High-Velocity Nozzle', 'Variable Trigger'],
    summary: 'Portable 20V air blower for clearing sawdust, metal filings, and electrical cabinets.',
  },
  {
    code: 'PRD-0016',
    slug: 'total-cordless-drill-20v-tdli200528',
    brand: 'TOTAL',
    model: 'TDLI200528',
    name: 'Cordless Drill Driver 20V',
    departmentSlug: 'cordless-tools',
    mode: 'retail',
    stockStatus: 'low_stock',
    pricePkr: 16800,
    img: '/assets/img/photo-f115501138-960.webp',
    alt: 'TOTAL 20V cordless drill stand-in',
    specs: ['20V Li-Ion', '2-Speed Gearbox', 'Torque Clutch'],
    summary: 'Reliable TOTAL 20V two-speed drill driver stocked at Bank Arcade, Serai Road.',
  },
  {
    code: 'PRD-0011',
    slug: 'total-cordless-impact-wrench-550nm-tiwli2040',
    brand: 'TOTAL',
    model: 'TIWLI2040',
    name: 'Cordless Impact Wrench 550Nm',
    departmentSlug: 'cordless-tools',
    mode: 'oos',
    stockStatus: 'out_of_stock',
    pricePkr: 26500,
    img: '/assets/img/photo-f194714985-960.webp',
    alt: 'TOTAL cordless impact wrench stand-in',
    specs: ['20V Brushless', '550Nm Torque', 'Ask for Restock'],
    summary: 'Currently out of stock — message Serai Road desk on WhatsApp for restock ETA or INGCO CIWLI2055 alternative.',
  },

  // --- 02. Power Tools ---
  {
    code: 'PRD-0007',
    slug: 'fixtec-grinder-5-inch-1200w-vs-fag12504v',
    brand: 'FIXTEC',
    model: 'FAG12504V',
    name: 'Angle Grinder 5" 1200W Variable Speed',
    departmentSlug: 'power-tools',
    mode: 'sale',
    stockStatus: 'in_stock',
    pricePkr: 7900,
    compareAtPkr: 8950,
    savePct: 12,
    img: '/assets/img/photo-f110318096-960.webp',
    alt: 'Variable speed angle grinder stand-in',
    specs: ['1200W Motor', '125mm (5") Wheel', '6-Step Speed Dial'],
    summary: 'Heavy-duty 1200W 5-inch angle grinder with variable speed dial for cutting, grinding, and polishing.',
    featured: true,
  },
  {
    code: 'PRD-0009',
    slug: 'fixtec-blower-600w-fbl60001',
    brand: 'FIXTEC',
    model: 'FBL60001',
    name: 'Electric Air Blower 600W',
    departmentSlug: 'power-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 6900,
    img: '/assets/img/photo-f5992018-960.webp',
    alt: 'Electric motor blower stand-in',
    specs: ['600W Corded', 'Lock-On Trigger', 'Dust Bag Included'],
    summary: 'High-airflow 600W corded workshop blower for server racks, workshops, and machinery cleanup.',
  },
  {
    code: 'PRD-0005',
    slug: 'fixtec-grinder-4-inch-900w-vs-fag900100v',
    brand: 'FIXTEC',
    model: 'FAG900100V',
    name: 'Angle Grinder 4" 900W Variable Speed',
    departmentSlug: 'power-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 5700,
    img: '/assets/img/photo-f110318096-960.webp',
    alt: '4 inch 900W angle grinder stand-in',
    specs: ['900W Motor', '100mm (4") Disc', 'Variable Speed'],
    summary: 'Slim-body 4-inch grinder for one-handed fabrication and tile work.',
  },
  {
    code: 'PRD-0008',
    slug: 'fixtec-blower-400w-fbl40001',
    brand: 'FIXTEC',
    model: 'FBL40001',
    name: 'Electric Air Blower 400W',
    departmentSlug: 'power-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 4700,
    img: '/assets/img/photo-f5992018-960.webp',
    alt: 'Compact 400W corded blower stand-in',
    specs: ['400W Motor', 'Compact Nozzle', '220–240V'],
    summary: 'Compact corded blower suited for electronics benches and light maintenance.',
  },
  {
    code: 'PRD-0003',
    slug: 'fixtec-rotary-hammer-800w-frh80001',
    brand: 'FIXTEC',
    model: 'FRH80001',
    name: 'Rotary Hammer 800W SDS-Plus',
    departmentSlug: 'power-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 11800,
    img: '/assets/img/photo-f194714985-960.webp',
    alt: 'SDS rotary hammer drill stand-in',
    specs: ['800W Impact', 'SDS-Plus Chuck', '3-Mode Selector'],
    summary: 'Three-mode rotary hammer for concrete anchor drilling, rotary drilling, and light chiseling.',
  },
  {
    code: 'PRD-0455',
    slug: 'ingco-rotary-hammer-950w-rgh9528',
    brand: 'INGCO',
    model: 'RGH9528',
    name: 'Rotary Hammer 950W Industrial',
    departmentSlug: 'power-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 23900,
    img: '/assets/img/photo-f194714985-960.webp',
    alt: 'Heavy duty 950W rotary hammer stand-in',
    specs: ['950W Motor', 'SDS-Plus', 'Anti-Vibration Grip'],
    summary: 'Contractor-grade 950W rotary hammer built for continuous masonry and concrete drilling.',
  },
  {
    code: 'PRD-0519',
    slug: 'ingco-rotary-hammer-1500w-rh150038',
    brand: 'INGCO',
    model: 'RH150038',
    name: 'Rotary Hammer 1500W SDS-Max',
    departmentSlug: 'power-tools',
    mode: 'sale',
    stockStatus: 'in_stock',
    pricePkr: 25900,
    compareAtPkr: 28500,
    savePct: 9,
    img: '/assets/img/photo-f5992018-960.webp',
    alt: '1500W heavy rotary hammer stand-in',
    specs: ['1500W Motor', 'Heavy Chisel Mode', 'Molded Carry Case'],
    summary: 'High-impact 1500W rotary hammer for heavy structural chasing and anchor work.',
  },
  {
    code: 'PRD-0525',
    slug: 'ingco-angle-grinder-2400w-9-inch-ag24008',
    brand: 'INGCO',
    model: 'AG24008',
    name: 'Angle Grinder 2400W 9-Inch',
    departmentSlug: 'power-tools',
    mode: 'sale',
    stockStatus: 'in_stock',
    pricePkr: 24900,
    compareAtPkr: 27400,
    savePct: 9,
    img: '/assets/img/photo-f110318096-960.webp',
    alt: '9 inch 2400W heavy angle grinder stand-in',
    specs: ['2400W Motor', '230mm (9") Disc', 'Rotating Rear Handle'],
    summary: 'Heavy steel-cutting and stone-grinding 9-inch grinder for fabrication yards.',
  },
  {
    code: 'PRD-0029',
    slug: 'total-angle-grinder-750w-tg10710056',
    brand: 'TOTAL',
    model: 'TG10710056',
    name: 'Angle Grinder 750W 4-Inch',
    departmentSlug: 'power-tools',
    mode: 'retail',
    stockStatus: 'low_stock',
    pricePkr: 7900,
    img: '/assets/img/photo-f110318096-960.webp',
    alt: 'TOTAL 750W 4-inch grinder stand-in',
    specs: ['750W Motor', '100mm Disc', 'Slide Switch'],
    summary: 'Compact TOTAL 4-inch grinder for site fabrication and weld cleanup.',
  },
  {
    code: 'PRD-0013',
    slug: 'total-electric-soldering-iron-100w-tet1100831',
    brand: 'TOTAL',
    model: 'TET1100831',
    name: 'Electric Soldering Iron 100W',
    departmentSlug: 'power-tools',
    mode: 'retail',
    stockStatus: 'low_stock',
    pricePkr: 2750,
    img: '/assets/img/photo-f5992018-960.webp',
    alt: 'Soldering and electrical tool stand-in',
    specs: ['100W Fast Heat', 'Long-Life Tip', 'Support Stand'],
    summary: '100W heavy soldering iron for automotive wiring harnesses and copper lugs.',
  },

  // --- 03. Hand Tools ---
  {
    code: 'PRD-0039',
    slug: 'wadfow-diagonal-cutting-pliers-wpl3926',
    brand: 'WADFOW',
    model: 'WPL3926',
    name: 'Diagonal Cutting Pliers 6" Heavy Grip',
    departmentSlug: 'hand-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 650,
    img: '/assets/img/photo-f11359782-960.webp',
    alt: 'Diagonal cutting hand pliers stand-in',
    specs: ['6-Inch Jaw', 'Cr-V Steel', 'Two-Tone Workshop Grip'],
    summary: 'Precision diagonal cutters for copper cable, binding wire, and workshop tasks.',
    featured: true,
  },
  {
    code: 'PRD-0042',
    slug: 'wadfow-insulated-long-nose-pliers-wpl2936',
    brand: 'WADFOW',
    model: 'WPL2936',
    name: 'Insulated Long Nose Pliers 6"',
    departmentSlug: 'hand-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 1050,
    img: '/assets/img/photo-f130554788-960.webp',
    alt: 'Long nose precision grip pliers stand-in',
    specs: ['1000V Insulated Grip', 'Serrated Jaws', 'Drop-Forged Steel'],
    summary: 'Insulated long-nose pliers designed for distribution boards and tight electrical bays.',
  },
  {
    code: 'PRD-0043',
    slug: 'wadfow-snap-off-blade-knife-wsk2918',
    brand: 'WADFOW',
    model: 'WSK2918',
    name: 'Snap-Off Utility Blade Knife 18mm',
    departmentSlug: 'hand-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 150,
    img: '/assets/img/photo-f11359782-960.webp',
    alt: 'Workshop utility hand tool stand-in',
    specs: ['18mm SK5 Blade', 'Auto-Lock Track', 'Pocket Clip'],
    summary: 'Everyday workshop utility cutter with positive blade lock.',
  },
  {
    code: 'PRD-0031',
    slug: 'total-pipe-wrench-12-inch-tht171206',
    brand: 'TOTAL',
    model: 'THT171206',
    name: 'Heavy Duty Pipe Wrench 12"',
    departmentSlug: 'hand-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 1850,
    img: '/assets/img/photo-f52526433-960.webp',
    alt: 'Heavy steel wrench in gloved hand stand-in',
    specs: ['12-Inch (300mm)', 'Drop-Forged Jaw', 'Ductile Cast Body'],
    summary: 'High-bite 12-inch pipe wrench for plumbing, GI piping, and plant maintenance.',
  },
  {
    code: 'PRD-0032',
    slug: 'total-ratchet-crimping-plier-6-thcpg2510',
    brand: 'TOTAL',
    model: 'THCPG2510',
    name: 'Ratchet Crimping Plier 6"',
    departmentSlug: 'hand-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 4100,
    img: '/assets/img/photo-f130554788-960.webp',
    alt: 'Ratchet crimping pliers stand-in',
    specs: ['Ratchet Lock Mechanism', 'Precision Die', 'Cushioned Handle'],
    summary: 'Controlled-pressure ratchet crimper for consistent cable lug terminations.',
  },
  {
    code: 'PRD-0024',
    slug: 'total-wire-stripper-tht1591',
    brand: 'TOTAL',
    model: 'THT1591',
    name: 'Automatic Wire Stripper & Cutter',
    departmentSlug: 'hand-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 1500,
    img: '/assets/img/photo-f11359782-960.webp',
    alt: 'Wire stripper hand tool stand-in',
    specs: ['0.2–6.0mm² Range', 'Integrated Cutter', 'Stop Gauge'],
    summary: 'Fast single-squeeze wire stripper for panel builders and electricians.',
  },
  {
    code: 'PRD-0151',
    slug: 'ingco-adjustable-wrench-10-inch-hadw131108',
    brand: 'INGCO',
    model: 'HADW131108',
    name: 'Adjustable Wrench 10" Industrial',
    departmentSlug: 'hand-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 2150,
    img: '/assets/img/photo-f52526433-960.webp',
    alt: 'Industrial adjustable spanner wrench stand-in',
    specs: ['10-Inch (250mm)', 'Laser Metric Scale', 'Cr-V Forged'],
    summary: 'Smooth knurl adjustment with tight jaw tolerance for zero nut rounding.',
  },
  {
    code: 'PRD-0220',
    slug: 'ingco-combination-pliers-hcp28208',
    brand: 'INGCO',
    model: 'HCP28208',
    name: 'High-Leverage Combination Pliers 8"',
    departmentSlug: 'hand-tools',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 1280,
    img: '/assets/img/photo-f130554788-960.webp',
    alt: 'High leverage combination pliers stand-in',
    specs: ['8-Inch (200mm)', '30% Less Effort Pivot', 'Cr-V Steel'],
    summary: 'High-leverage linesman pliers for twisting, gripping, and heavy wire cuts.',
  },

  // --- 04. Tool Sets & Kits ---
  {
    code: 'PRD-0091',
    slug: 'ingco-147-pcs-hand-tool-set-hkthp21471',
    brand: 'INGCO',
    model: 'HKTHP21471',
    name: '147 Pcs Master Hand & Power Tool Set',
    departmentSlug: 'tool-sets-kits',
    mode: 'sale',
    stockStatus: 'low_stock',
    pricePkr: 54500,
    compareAtPkr: 59000,
    savePct: 8,
    img: '/assets/img/photo-f147767177-960.webp',
    alt: '147 piece master workshop tool kit stand-in',
    specs: ['147 Organized Pieces', 'Heavy Carry Case', 'Complete Site Kit'],
    summary: 'Full workshop kit packing drivers, sockets, spanners, pliers, and bits in a molded lockable case.',
    featured: true,
    flagship: true,
  },
  {
    code: 'PRD-0015',
    slug: 'total-25pcs-socket-set-tht121251',
    brand: 'TOTAL',
    model: 'THT121251',
    name: '25 Pcs 1/2" Drive Socket Wrench Set',
    departmentSlug: 'tool-sets-kits',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 13200,
    img: '/assets/img/photo-f5430521-960.webp',
    alt: '25 piece 1/2 inch socket wrench set stand-in',
    specs: ['1/2" Drive Ratchet', '10–32mm Metric Sockets', 'Metal Latch Case'],
    summary: 'Mechanic-grade 1/2" drive metric socket set with extension bars and universal joint.',
    featured: true,
  },
  {
    code: 'PRD-0527',
    slug: 'ingco-8-pcs-ratchet-screwdriver-set-akisd0808',
    brand: 'INGCO',
    model: 'AKISD0808',
    name: '8 Pcs Ratchet Screwdriver Set',
    departmentSlug: 'tool-sets-kits',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 980,
    img: '/assets/img/photo-f147767177-960.webp',
    alt: 'Ratchet screwdriver bit set stand-in',
    specs: ['8 Interchangeable Bits', '3-Way Ratchet', 'Cr-V Steel'],
    summary: 'Quick-ratchet driver with PH, SL, and Torx tips stored cleanly.',
  },
  {
    code: 'PRD-0021',
    slug: 'total-15pcs-hss-drill-bit-set-tacsdl51501',
    brand: 'TOTAL',
    model: 'TACSDL51501',
    name: '15 Pcs HSS Metal Drill Bit Set',
    departmentSlug: 'tool-sets-kits',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 2550,
    img: '/assets/img/photo-f5430521-960.webp',
    alt: 'HSS drill bit and socket accessory set stand-in',
    specs: ['1.5mm–10mm Assortment', 'HSS Ground Flute', 'Indexed Case'],
    summary: 'High-speed steel twist drill bit index for mild steel, aluminum, and timber.',
  },
  {
    code: 'PRD-0028',
    slug: 'total-166-pcs-tools-set-thkthp41667',
    brand: 'TOTAL',
    model: 'THKTHP41667',
    name: '166 Pcs Master Workshop Tool Set',
    departmentSlug: 'tool-sets-kits',
    mode: 'oos',
    stockStatus: 'out_of_stock',
    pricePkr: 24900,
    img: '/assets/img/photo-f147767177-960.webp',
    alt: '166 piece workshop tool case stand-in',
    specs: ['166 Pieces', 'Aluminum Trolley / Case', 'Ask for Restock'],
    summary: 'Currently out of stock — inquire on WhatsApp for next container arrival or INGCO HKTHP21471.',
  },

  // --- 05. Welding & Heavy Workshop (B2B Quote-Only) ---
  {
    code: 'PRD-0516',
    slug: 'ingco-inverter-mma-welding-machine-ing-mma40010',
    brand: 'INGCO',
    model: 'ING-MMA40010',
    name: 'Inverter MMA Welding Machine 400A',
    departmentSlug: 'welding-heavy',
    mode: 'quote',
    stockStatus: 'low_stock',
    pricePkr: null,
    img: '/assets/img/photo-f64292894-960.webp',
    alt: 'Arc welding machine steel fabrication stand-in',
    specs: ['400A Industrial Output', 'IGBT Inverter Tech', 'Site Delivery Quote'],
    summary: 'Heavy industrial 400A inverter welding machine. Priced on inquiry for contractors and steel fabricators.',
    featured: true,
    flagship: true,
  },
  {
    code: 'PRD-0277',
    slug: 'ingco-bench-drill-press-dp133505',
    brand: 'INGCO',
    model: 'DP133505',
    name: 'Bench Pillar Drill Press 350W',
    departmentSlug: 'welding-heavy',
    mode: 'quote',
    stockStatus: 'low_stock',
    pricePkr: null,
    img: '/assets/img/photo-f194714985-960.webp',
    alt: 'Industrial bench drill press chuck stand-in',
    specs: ['13mm Chuck Capacity', '5-Speed Pulley', 'Cast-Iron Base'],
    summary: 'Precision pillar drill press for machine shops — request current Karachi counter or freight quote on WhatsApp.',
  },
  {
    code: 'PRD-0278',
    slug: 'ingco-drywall-sander-dws6003',
    brand: 'INGCO',
    model: 'DWS6003',
    name: 'Long-Reach Drywall Sander 1050W',
    departmentSlug: 'welding-heavy',
    mode: 'quote',
    stockStatus: 'low_stock',
    pricePkr: null,
    img: '/assets/img/photo-f64292894-960.webp',
    alt: 'Heavy finishing workshop machine stand-in',
    specs: ['225mm Sanding Pad', 'Telescopic Pole', 'Dust Extraction Port'],
    summary: 'Commercial ceiling and drywall finishing sander quoted per project requirement.',
  },
  {
    code: 'PRD-0432',
    slug: 'ingco-plastic-tube-welding-tool-ptwt8001',
    brand: 'INGCO',
    model: 'PTWT8001',
    name: 'PPR Plastic Pipe Welding Tool 800W',
    departmentSlug: 'welding-heavy',
    mode: 'oos',
    stockStatus: 'out_of_stock',
    pricePkr: 9200,
    img: '/assets/img/photo-f64292894-960.webp',
    alt: 'Pipe fusion welding kit stand-in',
    specs: ['20–63mm Dies', '800W Dual Element', 'Ask for Restock'],
    summary: 'Out of stock right now — message Serai Road counter on WhatsApp to check incoming stock.',
  },

  // --- 06. Pressure Washers & Vacuums ---
  {
    code: 'PRD-0320',
    slug: 'ingco-high-pressure-washer-2000w-hpwr20008',
    brand: 'INGCO',
    model: 'HPWR20008',
    name: 'High Pressure Washer 2000W',
    departmentSlug: 'washers-vacuums',
    mode: 'sale',
    stockStatus: 'in_stock',
    pricePkr: 38900,
    compareAtPkr: 42500,
    savePct: 8,
    img: '/assets/img/photo-f115662545-960.webp',
    alt: 'High pressure car and workshop washer stand-in',
    specs: ['2000W Motor', 'Auto-Stop Trigger', '5m High-Pressure Hose'],
    summary: 'Commercial-grade pressure washer built for service stations, AC cleaning, and vehicle bays.',
    featured: true,
  },
  {
    code: 'PRD-0321',
    slug: 'ingco-high-pressure-washer-1500w-hpwr15028',
    brand: 'INGCO',
    model: 'HPWR15028',
    name: 'High Pressure Washer 1500W',
    departmentSlug: 'washers-vacuums',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 30900,
    img: '/assets/img/photo-f115662545-960.webp',
    alt: '1500W compact pressure washer stand-in',
    specs: ['1500W Copper Motor', '130 Bar Max', 'Wheeled Frame'],
    summary: 'Mid-capacity pressure washer for home garages, solar panel washing, and contractor cleanup.',
  },
  {
    code: 'PRD-0511',
    slug: 'ingco-vacuum-cleaner-30l-vc14301',
    brand: 'INGCO',
    model: 'VC14301',
    name: 'Wet & Dry Vacuum Cleaner 30L',
    departmentSlug: 'washers-vacuums',
    mode: 'retail',
    stockStatus: 'low_stock',
    pricePkr: 34200,
    img: '/assets/img/photo-f115662545-960.webp',
    alt: '30L stainless wet and dry workshop cleaner stand-in',
    specs: ['30L Stainless Drum', '1400W Suction', 'Power Tool Socket'],
    summary: '30-liter stainless-tank wet and dry workshop extractor with blower port.',
  },

  // --- 07. Air & Pneumatic Tools ---
  {
    code: 'PRD-0161',
    slug: 'ingco-air-grease-lubricator-45l-agl02451',
    brand: 'INGCO',
    model: 'AGL02451',
    name: 'Pneumatic Air Grease Lubricator 45L',
    departmentSlug: 'air-pneumatic',
    mode: 'quote',
    stockStatus: 'low_stock',
    pricePkr: null,
    img: '/assets/img/photo-f5992018-960.webp',
    alt: 'Industrial air lubricator machinery stand-in',
    specs: ['45L Tank Capacity', '50:1 Pressure Ratio', 'Heavy Workshop Trolley'],
    summary: 'Heavy fleet-bay pneumatic grease pump — request current trade/workshop pricing via WhatsApp.',
  },
  {
    code: 'PRD-0074',
    slug: 'ingco-1-inch-air-impact-wrench-aiw11223',
    brand: 'INGCO',
    model: 'AIW11223',
    name: '1" Heavy Air Impact Wrench',
    departmentSlug: 'air-pneumatic',
    mode: 'retail',
    stockStatus: 'low_stock',
    pricePkr: 33500,
    img: '/assets/img/photo-f5430521-960.webp',
    alt: 'Heavy pneumatic impact drive stand-in',
    specs: ['1" Square Drive', 'Twin-Hammer Clutch', 'Long Anvil'],
    summary: 'Truck & heavy-machinery 1-inch pneumatic impact wrench for tire shops and transport fleets.',
  },

  // --- 08. Measuring & Layout ---
  {
    code: 'PRD-0150',
    slug: 'ingco-ac-dc-clamp-meter-dcm6005',
    brand: 'INGCO',
    model: 'DCM6005',
    name: 'AC/DC Digital Clamp Meter 600A',
    departmentSlug: 'measuring-layout',
    mode: 'oos',
    stockStatus: 'out_of_stock',
    pricePkr: 9800,
    img: '/assets/img/photo-f84736367-960.webp',
    alt: 'Digital measurement instrument stand-in',
    specs: ['600A AC/DC', 'True RMS', 'Ask for Restock'],
    summary: 'Currently out of stock — message us on WhatsApp to reserve from our next batch.',
    featured: true,
  },
  {
    code: 'PRD-0030',
    slug: 'total-steel-measuring-tape-5m-tmt34519',
    brand: 'TOTAL',
    model: 'TMT34519',
    name: 'Steel Measuring Tape 5m × 19mm',
    departmentSlug: 'measuring-layout',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 520,
    img: '/assets/img/photo-f84736367-960.webp',
    alt: 'Metric workshop measuring tool stand-in',
    specs: ['5m Length / 19mm Blade', 'Dual Metric & Inch', 'Rubberized Case'],
    summary: 'Impact-resistant 5m workshop measuring tape with clear metric/imperial markings.',
  },
  {
    code: 'PRD-0019',
    slug: 'total-spirit-level-tmt24036',
    brand: 'TOTAL',
    model: 'TMT24036',
    name: 'Box Beam Spirit Level 40cm',
    departmentSlug: 'measuring-layout',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 780,
    img: '/assets/img/photo-f84736367-960.webp',
    alt: 'Aluminum box beam spirit level stand-in',
    specs: ['0.5mm/m Accuracy', 'Milled Base', 'Shock-Proof Vials'],
    summary: 'Precision aluminum spirit level for masonry, framing, and cabinet alignment.',
  },
  {
    code: 'PRD-0047',
    slug: 'wadfow-steel-measuring-tape-7-5m-wmt4340',
    brand: 'WADFOW',
    model: 'WMT4340',
    name: 'Steel Measuring Tape 7.5m Heavy Case',
    departmentSlug: 'measuring-layout',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 690,
    img: '/assets/img/photo-f84736367-960.webp',
    alt: '7.5 meter measuring tape stand-in',
    specs: ['7.5m (25ft)', '25mm Wide Blade', 'Self-Lock Button'],
    summary: 'Wide-blade 7.5m contractor measuring tape with long horizontal standout.',
  },

  // --- 09. Gardening, Storage & Accessories ---
  {
    code: 'PRD-0374',
    slug: 'ingco-lithium-ion-grass-trimmer-cgtli20301',
    brand: 'INGCO',
    model: 'CGTLI20301',
    name: 'Cordless 20V Lithium-Ion Grass Trimmer',
    departmentSlug: 'workshop-storage',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 19500,
    img: '/assets/img/photo-f52526433-960.webp',
    alt: 'Outdoor maintenance tool stand-in',
    specs: ['20V P20S Platform', '300mm Cut Width', 'Telescopic Shaft'],
    summary: 'Quiet cordless lawn trimmer powered by INGCO 20V lithium batteries.',
  },
  {
    code: 'PRD-0503',
    slug: 'ingco-tool-bag-13-inch-htbg281328',
    brand: 'INGCO',
    model: 'HTBG281328',
    name: 'Heavy Canvas Tool Bag 13"',
    departmentSlug: 'workshop-storage',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 1550,
    img: '/assets/img/photo-f147767177-960.webp',
    alt: 'Contractor workshop storage kit stand-in',
    specs: ['13-Inch Reinforced Base', 'Multi-Pocket Exterior', 'Heavy Zipper'],
    summary: 'Compact, rugged canvas technician bag for field visits and daily hand tools.',
  },
  {
    code: 'PRD-0057',
    slug: 'wadfow-wire-cup-brush-wce3401',
    brand: 'WADFOW',
    model: 'WCE3401',
    name: 'Twisted Wire Cup Brush 3" for Grinder',
    departmentSlug: 'workshop-storage',
    mode: 'retail',
    stockStatus: 'in_stock',
    pricePkr: 280,
    img: '/assets/img/photo-f110318096-960.webp',
    alt: 'Grinder wire brush accessory stand-in',
    specs: ['M14 Spindle Thread', 'Hardened Steel Wire', 'Rust & Weld Scale'],
    summary: 'Heavy crimped/twisted wire cup brush for stripping rust, paint, and weld slag.',
  },
];

export type AvailabilityFilter = 'in_stock' | 'sale' | 'quote' | 'out_of_stock';
export type SortOption = 'featured' | 'price_asc' | 'price_desc' | 'name_asc' | 'brand_asc' | 'stock_first';

export interface CatalogFilterInput {
  q?: string;
  dept?: string;
  brands?: string[];
  availability?: AvailabilityFilter[];
  minPrice?: number | null;
  maxPrice?: number | null;
  sort?: SortOption;
}

export function filterCatalog(input: CatalogFilterInput): Product[] {
  const q = (input.q ?? '').trim().toLowerCase();
  const dept = input.dept && input.dept !== 'all' ? input.dept : null;
  const brandSet = new Set((input.brands ?? []).map((b) => b.toUpperCase()));
  const availSet = new Set(input.availability ?? []);

  const filtered = CATALOG.filter((p) => {
    if (dept && p.departmentSlug !== dept) return false;
    if (brandSet.size > 0 && !brandSet.has(p.brand)) return false;

    if (availSet.size > 0) {
      const matchesAvail =
        (availSet.has('in_stock') && (p.stockStatus === 'in_stock' || p.stockStatus === 'low_stock')) ||
        (availSet.has('sale') && p.mode === 'sale') ||
        (availSet.has('quote') && p.mode === 'quote') ||
        (availSet.has('out_of_stock') && p.stockStatus === 'out_of_stock');
      if (!matchesAvail) return false;
    }

    if (input.minPrice != null && !Number.isNaN(input.minPrice)) {
      if (p.pricePkr == null || p.pricePkr < input.minPrice) return false;
    }
    if (input.maxPrice != null && !Number.isNaN(input.maxPrice)) {
      if (p.pricePkr == null || p.pricePkr > input.maxPrice) return false;
    }

    if (q) {
      const haystack = `${p.name} ${p.brand} ${p.model} ${p.code} ${p.specs.join(' ')} ${p.summary}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  const sort = input.sort ?? 'featured';
  const sorted = [...filtered];

  if (sort === 'price_asc') {
    sorted.sort((a, b) => (a.pricePkr ?? Number.MAX_SAFE_INTEGER) - (b.pricePkr ?? Number.MAX_SAFE_INTEGER));
  } else if (sort === 'price_desc') {
    sorted.sort((a, b) => (b.pricePkr ?? -1) - (a.pricePkr ?? -1));
  } else if (sort === 'name_asc') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'brand_asc') {
    sorted.sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));
  } else if (sort === 'stock_first') {
    const rank = (s: StockStatus) => (s === 'in_stock' ? 0 : s === 'low_stock' ? 1 : 2);
    sorted.sort((a, b) => rank(a.stockStatus) - rank(b.stockStatus));
  } else {
    sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }

  return sorted;
}

export function getProductBySlug(slug: string): Product | undefined {
  return CATALOG.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameDept = CATALOG.filter((p) => p.code !== product.code && p.departmentSlug === product.departmentSlug);
  const sameBrand = CATALOG.filter(
    (p) => p.code !== product.code && p.departmentSlug !== product.departmentSlug && p.brand === product.brand
  );
  const rest = CATALOG.filter(
    (p) => p.code !== product.code && p.departmentSlug !== product.departmentSlug && p.brand !== product.brand
  );
  return [...sameDept, ...sameBrand, ...rest].slice(0, limit);
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  label: string;
}

export interface ProductDetailData {
  gallery: ProductGalleryImage[];
  specRows: Array<{ label: string; value: string }>;
  highlights: string[];
}

export function getProductDetailData(product: Product): ProductDetailData {
  const dept = getDepartmentBySlug(product.departmentSlug);
  const secondarySrc =
    product.img === '/assets/img/photo-f194714985-960.webp'
      ? '/assets/img/photo-f5992018-960.webp'
      : '/assets/img/photo-f194714985-960.webp';
  const tertiarySrc = dept?.coverImg && dept.coverImg !== product.img
    ? dept.coverImg
    : '/assets/img/photo-f147767177-960.webp';

  const gallery: ProductGalleryImage[] = [
    { src: product.img, alt: product.alt, label: 'Main View' },
    { src: secondarySrc, alt: `${product.name} workshop detail stand-in`, label: 'Workshop Detail' },
    { src: tertiarySrc, alt: `${product.name} kit and department context stand-in`, label: 'Line Context' },
  ];

  const availabilityText =
    product.stockStatus === 'in_stock'
      ? 'In Stock — Ready for Karachi Pickup or Dispatch'
      : product.stockStatus === 'low_stock'
      ? 'Low Stock — Confirm Qty on WhatsApp for Bulk'
      : 'Out of Stock — Inquire Restock ETA';

  const fulfillmentText =
    product.mode === 'quote'
      ? 'B2B Trade Quote · Serai Rd Pickup or Freight'
      : 'Cash on Delivery · Bank IBFT · Serai Rd Pickup';

  const specRows: Array<{ label: string; value: string }> = [
    { label: 'Brand', value: product.brand },
    { label: 'Model Number', value: product.model },
    { label: 'ABS SKU', value: product.code },
    { label: 'Department', value: dept ? `${dept.index} · ${dept.name}` : product.departmentSlug },
    { label: 'Availability', value: availabilityText },
    { label: 'Fulfillment', value: fulfillmentText },
    { label: 'Checking / Warranty', value: 'Counter checking warranty (terms pending owner sign-off)' },
    ...product.specs.map((spec, idx) => ({
      label: `Key Spec 0${idx + 1}`,
      value: spec,
    })),
  ];

  const highlights: string[] = [
    `Genuine ${product.brand} hardware (Model ${product.model}) tracked under SKU ${product.code} at Bank Arcade, Serai Road.`,
    product.specs.length > 0
      ? `Core specification: ${product.specs.join(' · ')}.`
      : 'Workshop-tested specification backed by Abdullah Bhai & Sons counter support.',
    product.mode === 'quote'
      ? 'Available for project, factory, and reseller quotations directly via WhatsApp (0324-2805289).'
      : 'Available for Bank Arcade counter pickup, Cash on Delivery (COD), or Bank IBFT transfer with zero online gateway fees.',
  ];

  return { gallery, specRows, highlights };
}
