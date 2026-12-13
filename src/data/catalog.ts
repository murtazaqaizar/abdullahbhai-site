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
  /** Every photo, main one first. */
  images?: string[];
}

// The catalogue is not stored in this site. It comes from the inventory software's
// storefront API on every request (src/lib/catalog-source.ts), so prices, stock and
// what is online are always the shop's own figures. Purchase cost never reaches here.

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

export function filterCatalog(catalog: Product[], input: CatalogFilterInput): Product[] {
  const q = (input.q ?? '').trim().toLowerCase();
  const dept = input.dept && input.dept !== 'all' ? input.dept : null;
  const brandSet = new Set((input.brands ?? []).map((b) => b.toUpperCase()));
  const availSet = new Set(input.availability ?? []);

  const filtered = catalog.filter((p) => {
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

export function getProductBySlug(catalog: Product[], slug: string): Product | undefined {
  return catalog.find((p) => p.slug === slug);
}

export function getRelatedProducts(catalog: Product[], product: Product, limit = 4): Product[] {
  const sameDept = catalog.filter((p) => p.code !== product.code && p.departmentSlug === product.departmentSlug);
  const sameBrand = catalog.filter(
    (p) => p.code !== product.code && p.departmentSlug !== product.departmentSlug && p.brand === product.brand
  );
  const rest = catalog.filter(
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

  // Real photos from the inventory software win; the stand-in set fills in until a
  // product has more than one photo of its own.
  const own = product.images ?? [];
  const gallery: ProductGalleryImage[] = own.length > 1
    ? own.map((src, i) => ({ src, alt: i === 0 ? product.alt : `${product.alt}, photo ${i + 1}`, label: i === 0 ? 'Main View' : `Photo ${i + 1}` }))
    : [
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
