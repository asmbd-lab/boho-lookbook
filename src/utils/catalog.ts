import type { CatalogProduct, InquiryBagItem } from '../types/catalog';

export const BOHO_WHATSAPP_NUMBER = '8801715559567';
export const BOHO_DISPLAY_PHONE = '+880 1715-559567';
export const BOHO_EMAIL = 'info@bohobd.com';
export const BOHO_STORE_URL = 'https://store.bohobd.com';

export function formatBDT(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return 'Upon Inquiry';
  }
  return `BDT ${Math.round(amount).toLocaleString('en-US')}`;
}

export function getUnitPrice(product: CatalogProduct): number | null {
  if (product.pricing.regular_bdt === null) {
    return null;
  }
  return product.pricing.sale_bdt ?? product.pricing.regular_bdt;
}

export function isUponInquiry(product: CatalogProduct): boolean {
  return product.pricing.regular_bdt === null;
}

export function getSavingsPercent(product: CatalogProduct): number | null {
  const { regular_bdt, sale_bdt } = product.pricing;
  if (!regular_bdt || !sale_bdt || sale_bdt >= regular_bdt) return null;
  return Math.round(((regular_bdt - sale_bdt) / regular_bdt) * 100);
}

/**
 * Clean editorial description prose for display without mutating raw catalog.json.
 * Strips internal editorial notes like "confirm against the production specification",
 * leading title echoes, and inline Dimensions blocks that are already rendered cleanly.
 */
export function cleanDescriptionForDisplay(product: CatalogProduct): {
  paragraphs: string[];
  details: { label: string; value: string }[];
} {
  const raw = (product.description || product.short_description || '').replace(/\r\n/g, '\n');

  const lines = raw
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const paragraphs: string[] = [];
  const details: { label: string; value: string }[] = [];

  const detailKeys = [
    'Color (Base)',
    'Colour',
    'Color',
    'Shade',
    'Material (Base)',
    'Material',
    'Finish',
    'Form',
    'Style',
    'Collection',
    'Use',
    'Care',
    'Visible arrangement',
  ];

  let inDetails = false;

  for (const line of lines) {
    const cleaned = line
      .replace(/^Product note:.*$/i, '')
      .replace(/\(confirm [^)]*\)/gi, '')
      .replace(/confirm [^.]*\./gi, '')
      .replace(/^Short Description:\s*/i, '')
      .replace(/^imensions:$/i, 'Dimensions:')
      .trim();

    if (!cleaned) continue;

    // Skip lines that purely repeat the title or collection header
    const lower = cleaned.toLowerCase();
    if (
      lower === product.title.toLowerCase() ||
      lower === product.subtitle.toLowerCase() ||
      lower === `${product.title} — ${product.subtitle}`.toLowerCase() ||
      lower === `${product.title} — ${product.collection}`.toLowerCase() ||
      lower === product.collection.toLowerCase() ||
      lower === 'details:' ||
      lower === 'details' ||
      lower === 'orah series' ||
      lower.startsWith('dimensions')
    ) {
      if (lower.startsWith('details')) inDetails = true;
      continue;
    }

    // Extract key-value detail pairs
    const matchedKey = detailKeys.find((k) =>
      cleaned.toLowerCase().startsWith(`${k.toLowerCase()}:`)
    );

    if (matchedKey) {
      inDetails = true;
      const value = cleaned
        .slice(matchedKey.length + 1)
        .replace(/\(confirm[^)]*\)/gi, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (value) {
        details.push({ label: matchedKey === 'Colour' ? 'Color' : matchedKey, value });
      }
      continue;
    }

    if (inDetails && cleaned.length < 48 && cleaned.includes(':')) {
      const [k, ...rest] = cleaned.split(':');
      const v = rest.join(':').trim();
      if (k && v) {
        details.push({ label: k.trim(), value: v });
        continue;
      }
    }

    paragraphs.push(cleaned);
  }

  // Fallback to short description sentence if main paragraphs became empty
  if (paragraphs.length === 0 && product.short_description) {
    const firstBlock = product.short_description.split(/Dimensions/i)[0].trim();
    if (firstBlock) paragraphs.push(firstBlock.replace(/^Short Description:\s*/i, '').replace(/^uiet,/i, 'Quiet,'));
  }

  return { paragraphs, details };
}

/**
 * Splits concatenated dimension strings (seen on a few ORAH / RAYAA items)
 * into clean individual specification lines.
 */
export function normalizeDimensions(dimensions: string[]): string[] {
  const out: string[] = [];
  for (const raw of dimensions) {
    const cleaned = raw
      .replace(/^Dimensions:\s*/i, '')
      .replace(/Diameter \(/g, '\nDiameter (')
      .replace(/Hanging Length:/g, '\nHanging Length:')
      .replace(/Height\s*:/g, '\nHeight:')
      .replace(/Height \(/g, '\nHeight (')
      .replace(/Inche$/i, 'Inches');

    cleaned
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((s) => out.push(s));
  }
  return out;
}

export function extractMaterialHint(product: CatalogProduct): string {
  const text = `${product.description} ${product.short_description}`.toLowerCase();
  if (text.includes('clay & wood beads') || text.includes('beaded')) return 'Clay & Wood Beads';
  if (text.includes('macrame')) return 'Handwoven Macramé';
  if (text.includes('jute') || text.includes('burlap')) return 'Jute & Natural Fibre';
  if (text.includes('cotton & linen') || text.includes('linen fabric')) return 'Cotton & Linen';
  if (text.includes('paper mache')) return 'Clay & Paper Mâché';
  if (text.includes('coffee paint') || text.includes('coffee grounds')) return 'Terracotta & Coffee Paint';
  if (text.includes('terracotta')) return 'Terracotta Clay';
  return 'Natural Earthenware';
}

export function buildInquirySummary(
  items: { product: CatalogProduct; quantity: number }[]
): {
  text: string;
  subtotal: number;
  pricedCount: number;
  inquiryCount: number;
} {
  let subtotal = 0;
  let pricedCount = 0;
  let inquiryCount = 0;

  const lines: string[] = [
    'Hello BOHO Team,',
    '',
    'I would like to inquire about the following pieces from the Editorial Lookbook (Issue 03):',
    '',
  ];

  items.forEach(({ product, quantity }, idx) => {
    const unit = getUnitPrice(product);
    if (unit !== null) {
      const lineTotal = unit * quantity;
      subtotal += lineTotal;
      pricedCount += quantity;
      lines.push(
        `${idx + 1}. ${product.title} (${product.sku_code}) — ${product.collection}`
      );
      lines.push(
        `   Qty: ${quantity} × ${formatBDT(unit)} = ${formatBDT(lineTotal)}`
      );
    } else {
      inquiryCount += quantity;
      lines.push(
        `${idx + 1}. ${product.title} (${product.sku_code}) — ${product.collection}`
      );
      lines.push(`   Qty: ${quantity} × Upon Inquiry`);
    }
  });

  lines.push('');
  if (pricedCount > 0) {
    lines.push(`Estimated Subtotal (${pricedCount} priced ${pricedCount === 1 ? 'piece' : 'pieces'}): ${formatBDT(subtotal)}`);
  }
  if (inquiryCount > 0) {
    lines.push(`Plus ${inquiryCount} ${inquiryCount === 1 ? 'piece' : 'pieces'} marked "Upon Inquiry" (please share pricing & lead time).`);
  }
  lines.push('');
  lines.push('Could you please confirm availability, delivery timeline, and final pricing?');

  return {
    text: lines.join('\n'),
    subtotal,
    pricedCount,
    inquiryCount,
  };
}

export function getWhatsAppHref(message: string): string {
  return `https://wa.me/${BOHO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function resolveBagItems(
  bag: InquiryBagItem[],
  productMap: Map<number, CatalogProduct>
): { product: CatalogProduct; quantity: number }[] {
  return bag
    .map((entry) => {
      const product = productMap.get(entry.productId);
      if (!product) return null;
      return { product, quantity: entry.quantity };
    })
    .filter((item): item is { product: CatalogProduct; quantity: number } => item !== null);
}

export type HeightBucket = 'all' | 'small' | 'medium' | 'tall';

export type PricePreset =
  | 'all'
  | 'under-3000'
  | '3000-8000'
  | '8000-15000'
  | 'over-15000'
  | 'inquiry';

export const MATERIAL_OPTIONS = [
  'Terracotta Clay',
  'Natural Earthenware',
  'Terracotta & Coffee Paint',
  'Jute & Natural Fibre',
  'Clay & Wood Beads',
  'Clay & Paper Mâché',
  'Handwoven Macramé',
  'Cotton & Linen',
] as const;

/**
 * Extracts primary vertical height in inches from a product's real dimensions array.
 * Handles ranges ("36–38 inches") by using the upper bound and converts cm via / 2.54.
 */
export function parseHeightInches(product: CatalogProduct): number | null {
  const joined = normalizeDimensions(product.dimensions).join(' | ');
  if (!joined) return null;

  // Prefer total Base + Shade height for lamps, otherwise first Height mention
  const totalMatch = joined.match(
    /height\s*\(\s*base\s*\+\s*shade\s*\)[^0-9]*(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?\s*(cm|in(?:ch|ches)?)?/i
  );
  const genericMatch = joined.match(
    /height[^0-9]*(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?\s*(cm|in(?:ch|ches)?)/i
  );
  const match = totalMatch || genericMatch;
  if (!match) return null;

  const val = parseFloat(match[2] || match[1]);
  if (Number.isNaN(val)) return null;
  const unit = (match[3] || 'in').toLowerCase();
  const inches = unit.startsWith('cm') ? val / 2.54 : val;
  return Math.round(inches * 10) / 10;
}

export function getHeightBucket(product: CatalogProduct): Exclude<HeightBucket, 'all'> | null {
  const h = parseHeightInches(product);
  if (h === null) return null;
  if (h <= 12) return 'small';
  if (h <= 22) return 'medium';
  return 'tall';
}

export function formatHeightInches(product: CatalogProduct): string {
  const h = parseHeightInches(product);
  if (h === null) return 'See specs';
  return `${Math.round(h)} in (${Math.round(h * 2.54)} cm)`;
}

export function matchesPricePreset(product: CatalogProduct, preset: PricePreset): boolean {
  if (preset === 'all') return true;
  if (preset === 'inquiry') return isUponInquiry(product);
  const unit = getUnitPrice(product);
  if (unit === null) return false;
  switch (preset) {
    case 'under-3000':
      return unit < 3000;
    case '3000-8000':
      return unit >= 3000 && unit <= 8000;
    case '8000-15000':
      return unit > 8000 && unit <= 15000;
    case 'over-15000':
      return unit > 15000;
    default:
      return true;
  }
}

/**
 * Deterministic cross-chapter pairing engine returning 3 complementary real products.
 * - Earthenware -> contrasting-height earthenware + 1 ORAH lamp + 1 RAYAA pendant
 * - ORAH lamp   -> anchor earthenware vessel + complementary earthenware + 1 RAYAA pendant
 * - RAYAA light -> sculptural earthenware vessel + 1 ORAH lamp + contrasting earthenware
 */
export function getCuratedPairings(
  product: CatalogProduct,
  allProducts: CatalogProduct[]
): CatalogProduct[] {
  const used = new Set<number>([product.id]);
  const pickDeterministic = (pool: CatalogProduct[], offset: number): CatalogProduct | null => {
    const candidates = pool.filter((p) => !used.has(p.id));
    if (candidates.length === 0) return null;
    const idx = Math.abs(product.id * 7 + offset * 13) % candidates.length;
    const chosen = candidates[idx];
    used.add(chosen.id);
    return chosen;
  };

  const earthenware = allProducts.filter((p) => p.chapter === 'earthenware');
  const orah = allProducts.filter((p) => p.chapter === 'orah');
  const rayaa = allProducts.filter((p) => p.chapter === 'rayaa');

  const sourceHeight = getHeightBucket(product);
  const contrastingEarthenware = earthenware.filter((p) => {
    const h = getHeightBucket(p);
    if (!sourceHeight || !h) return p.collection !== product.collection;
    return h !== sourceHeight;
  });

  const preferredVessels =
    contrastingEarthenware.length > 0 ? contrastingEarthenware : earthenware;

  const picked: (CatalogProduct | null)[] = [];

  if (product.chapter === 'earthenware') {
    const otherCollection = preferredVessels.filter((p) => p.collection !== product.collection);
    picked.push(pickDeterministic(otherCollection.length ? otherCollection : preferredVessels, 1));
    picked.push(pickDeterministic(orah, 2));
    picked.push(pickDeterministic(rayaa, 3));
  } else if (product.chapter === 'orah') {
    const tallVessels = earthenware.filter((p) => getHeightBucket(p) === 'tall');
    const lowVessels = earthenware.filter((p) => getHeightBucket(p) === 'small');
    picked.push(pickDeterministic(tallVessels.length ? tallVessels : earthenware, 1));
    picked.push(pickDeterministic(lowVessels.length ? lowVessels : earthenware, 2));
    picked.push(pickDeterministic(rayaa, 3));
  } else {
    const sculptural = earthenware.filter((p) => p.collection === 'SILENCE Series' || p.collection === 'EON Collection');
    picked.push(pickDeterministic(sculptural.length ? sculptural : earthenware, 1));
    picked.push(pickDeterministic(orah, 2));
    const accent = earthenware.filter((p) => getHeightBucket(p) === 'small');
    picked.push(pickDeterministic(accent.length ? accent : earthenware, 3));
  }

  return picked.filter((p): p is CatalogProduct => p !== null);
}

export function encodeMoodboardShareUrl(ids: number[]): string {
  const url = new URL(window.location.href);
  if (ids.length > 0) {
    url.searchParams.set('mood', ids.join(','));
  } else {
    url.searchParams.delete('mood');
  }
  return url.toString();
}

export function decodeMoodboardIds(
  search: string,
  productMap: Map<number, CatalogProduct>
): number[] {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('mood');
    if (!raw) return [];
    const seen = new Set<number>();
    const valid: number[] = [];
    for (const part of raw.split(',')) {
      const id = Number(part.trim());
      if (Number.isInteger(id) && id > 0 && !seen.has(id) && productMap.has(id)) {
        seen.add(id);
        valid.push(id);
      }
    }
    return valid;
  } catch {
    return [];
  }
}

export function clearMoodboardParamFromUrl(): void {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('mood')) {
      url.searchParams.delete('mood');
      window.history.replaceState({}, '', url.toString());
    }
  } catch {
    // Ignore history API errors in restricted environments
  }
}

