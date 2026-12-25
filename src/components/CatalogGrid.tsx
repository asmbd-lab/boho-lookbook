import { useMemo, useState } from 'react';
import { Bookmark, Columns2, Plus, SlidersHorizontal } from 'lucide-react';
import type { CatalogCollectionMeta, CatalogProduct, ChapterId } from '../types/catalog';
import {
  extractMaterialHint,
  formatBDT,
  getHeightBucket,
  getUnitPrice,
  isUponInquiry,
  matchesPricePreset,
  type HeightBucket,
  type PricePreset,
} from '../utils/catalog';
import { ProductImage } from './ProductImage';

interface CatalogGridProps {
  chapterId: ChapterId;
  chapterLabel: string;
  products: CatalogProduct[];
  collections: CatalogCollectionMeta[];
  initialCollection?: string;
  onOpenProduct: (product: CatalogProduct, siblingList: CatalogProduct[]) => void;
  onAddToBag: (product: CatalogProduct) => void;
  onTogglePin: (product: CatalogProduct) => void;
  isPinned: (productId: number) => boolean;
  onToggleCompare: (product: CatalogProduct) => void;
  isCompared: (productId: number) => boolean;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'title-asc';

const PRICE_PRESET_OPTIONS: { id: PricePreset; label: string }[] = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-3000', label: 'Under 3,000' },
  { id: '3000-8000', label: '3,000 – 8,000' },
  { id: '8000-15000', label: '8,000 – 15,000' },
  { id: 'over-15000', label: 'Over 15,000' },
  { id: 'inquiry', label: 'Upon Inquiry' },
];

const HEIGHT_OPTIONS: { id: HeightBucket; label: string }[] = [
  { id: 'all', label: 'All Heights' },
  { id: 'small', label: 'Low ≤ 12 in' },
  { id: 'medium', label: 'Medium 13–22 in' },
  { id: 'tall', label: 'Tall > 22 in' },
];

export function CatalogGrid({
  chapterId,
  chapterLabel,
  products,
  collections,
  initialCollection,
  onOpenProduct,
  onAddToBag,
  onTogglePin,
  isPinned,
  onToggleCompare,
  isCompared,
}: CatalogGridProps) {
  const [selectedCollection, setSelectedCollection] = useState<string>(
    initialCollection || 'ALL'
  );
  const [limitedOnly, setLimitedOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [refineOpen, setRefineOpen] = useState<boolean>(false);
  const [pricePreset, setPricePreset] = useState<PricePreset>('all');
  const [maxPrice, setMaxPrice] = useState<number>(21000);
  const [selectedMaterial, setSelectedMaterial] = useState<string>('ALL');
  const [heightBucket, setHeightBucket] = useState<HeightBucket>('all');

  const showCollectionFilters = chapterId === 'earthenware' && collections.length > 1;
  const limitedCount = useMemo(
    () => products.filter((p) => p.is_limited_edition).length,
    [products]
  );

  // Only show material choices that exist inside this chapter
  const chapterMaterials = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of products) {
      const mat = extractMaterialHint(p);
      counts.set(mat, (counts.get(mat) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [products]);

  const activeRefineCount =
    (pricePreset !== 'all' ? 1 : 0) +
    (maxPrice < 21000 ? 1 : 0) +
    (selectedMaterial !== 'ALL' ? 1 : 0) +
    (heightBucket !== 'all' ? 1 : 0);

  const resetAllFilters = () => {
    setSelectedCollection('ALL');
    setLimitedOnly(false);
    setPricePreset('all');
    setMaxPrice(21000);
    setSelectedMaterial('ALL');
    setHeightBucket('all');
  };

  const filteredProducts = useMemo(() => {
    const base = products.filter((p) => {
      if (showCollectionFilters && selectedCollection !== 'ALL' && p.collection !== selectedCollection) {
        return false;
      }
      if (limitedOnly && !p.is_limited_edition) {
        return false;
      }
      if (!matchesPricePreset(p, pricePreset)) {
        return false;
      }
      if (maxPrice < 21000 && pricePreset !== 'inquiry') {
        const unit = getUnitPrice(p);
        if (unit === null || unit > maxPrice) return false;
      }
      if (selectedMaterial !== 'ALL' && extractMaterialHint(p) !== selectedMaterial) {
        return false;
      }
      if (heightBucket !== 'all' && getHeightBucket(p) !== heightBucket) {
        return false;
      }
      return true;
    });

    if (sortBy === 'featured') return base;

    return [...base].sort((a, b) => {
      if (sortBy === 'title-asc') return a.title.localeCompare(b.title);
      const pa = getUnitPrice(a);
      const pb = getUnitPrice(b);
      if (pa === null && pb === null) return a.title.localeCompare(b.title);
      if (pa === null) return 1;
      if (pb === null) return -1;
      return sortBy === 'price-asc' ? pa - pb : pb - pa;
    });
  }, [
    products,
    showCollectionFilters,
    selectedCollection,
    limitedOnly,
    pricePreset,
    maxPrice,
    selectedMaterial,
    heightBucket,
    sortBy,
  ]);

  return (
    <section
      id={`grid-${chapterId}`}
      className="border-t border-[#D8C3A5]/15 bg-[#0F0F11] py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D8C3A5]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]">
              Complete Lookbook Index
            </p>
            <h2 className="mt-2 font-serif text-4xl font-light text-[#F2EFE9] sm:text-5xl">
              {chapterLabel}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#9E988E] tabular-nums">
              Showing {filteredProducts.length} of {products.length} pieces
            </span>
            <button
              type="button"
              onClick={() => setRefineOpen((prev) => !prev)}
              aria-expanded={refineOpen}
              className={`inline-flex items-center gap-2 border px-3.5 py-2 font-sans text-[10px] uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${
                refineOpen || activeRefineCount > 0
                  ? 'border-[#D8C3A5] bg-[#181512] text-[#D8C3A5]'
                  : 'border-[#D8C3A5]/25 bg-[#161513] text-[#F2EFE9] hover:border-[#D8C3A5]/60'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.4} />
              <span>Refine{activeRefineCount > 0 ? ` (${activeRefineCount})` : ''}</span>
            </button>
            <select
              aria-label="Sort catalog pieces"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="border border-[#D8C3A5]/25 bg-[#161513] px-3.5 py-2 font-sans text-[10px] uppercase tracking-[0.18em] text-[#F2EFE9] focus:border-[#D8C3A5] focus:outline-none"
            >
              <option value="featured">Curated Order</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="title-asc">Title: A → Z</option>
            </select>
          </div>
        </div>

        {/* Expandable Refine Panel (Price, Material, Height) */}
        {refineOpen && (
          <div className="animate-fade-soft mt-6 border border-[#D8C3A5]/20 bg-[#161513] p-5 sm:p-6">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Price Range Presets + Slider */}
              <div className="lg:col-span-5">
                <div className="flex items-baseline justify-between">
                  <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#D8C3A5]">
                    Price Range (BDT)
                  </p>
                  {pricePreset !== 'inquiry' && (
                    <span className="font-sans text-[10px] text-[#9E988E] tabular-nums">
                      {maxPrice >= 21000 ? 'Any ceiling' : `Up to BDT ${maxPrice.toLocaleString('en-US')}`}
                    </span>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {PRICE_PRESET_OPTIONS.map((opt) => {
                    const active = pricePreset === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPricePreset(opt.id);
                          if (opt.id === 'inquiry') setMaxPrice(21000);
                        }}
                        className={`border px-2.5 py-1.5 font-sans text-[9.5px] tracking-[0.12em] transition-colors whitespace-nowrap ${
                          active
                            ? 'border-[#D8C3A5] bg-[#D8C3A5] text-[#0F0F11] font-medium'
                            : 'border-[#D8C3A5]/15 bg-[#0F0F11] text-[#9E988E] hover:border-[#D8C3A5]/50 hover:text-[#F2EFE9]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {pricePreset !== 'inquiry' && (
                  <div className="mt-4">
                    <input
                      type="range"
                      min={1000}
                      max={21000}
                      step={500}
                      value={maxPrice}
                      aria-label="Maximum price in BDT"
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-[#D8C3A5]"
                    />
                    <div className="mt-1 flex justify-between font-sans text-[9px] text-[#9E988E] tabular-nums">
                      <span>BDT 1,000</span>
                      <span>No limit</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Material Filter */}
              <div className="lg:col-span-4">
                <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#D8C3A5]">
                  Material Family
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedMaterial('ALL')}
                    className={`border px-2.5 py-1.5 font-sans text-[9.5px] tracking-[0.12em] transition-colors whitespace-nowrap ${
                      selectedMaterial === 'ALL'
                        ? 'border-[#D8C3A5] bg-[#D8C3A5] text-[#0F0F11] font-medium'
                        : 'border-[#D8C3A5]/15 bg-[#0F0F11] text-[#9E988E] hover:border-[#D8C3A5]/50 hover:text-[#F2EFE9]'
                    }`}
                  >
                    All Materials
                  </button>
                  {chapterMaterials.map(([mat, count]) => {
                    const active = selectedMaterial === mat;
                    return (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setSelectedMaterial(mat)}
                        className={`border px-2.5 py-1.5 font-sans text-[9.5px] tracking-[0.12em] transition-colors whitespace-nowrap ${
                          active
                            ? 'border-[#D8C3A5] bg-[#D8C3A5] text-[#0F0F11] font-medium'
                            : 'border-[#D8C3A5]/15 bg-[#0F0F11] text-[#9E988E] hover:border-[#D8C3A5]/50 hover:text-[#F2EFE9]'
                        }`}
                      >
                        {mat} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Height Filter */}
              <div className="flex flex-col justify-between lg:col-span-3">
                <div>
                  <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#D8C3A5]">
                    Scale & Height
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {HEIGHT_OPTIONS.map((opt) => {
                      const active = heightBucket === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setHeightBucket(opt.id)}
                          className={`border px-2.5 py-1.5 font-sans text-[9.5px] tracking-[0.12em] transition-colors whitespace-nowrap ${
                            active
                              ? 'border-[#D8C3A5] bg-[#D8C3A5] text-[#0F0F11] font-medium'
                              : 'border-[#D8C3A5]/15 bg-[#0F0F11] text-[#9E988E] hover:border-[#D8C3A5]/50 hover:text-[#F2EFE9]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {(activeRefineCount > 0 || selectedCollection !== 'ALL' || limitedOnly) && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="mt-5 self-start border-b border-[#D8C3A5]/40 pb-0.5 font-sans text-[9.5px] uppercase tracking-[0.2em] text-[#D8C3A5] hover:text-[#F2EFE9]"
                  >
                    Reset All Filters
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Sleek Pill Filter Bar (Chapter 01 Collections + Limited Toggle) */}
        {(showCollectionFilters || limitedCount > 0) && (
          <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {showCollectionFilters && (
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setSelectedCollection('ALL')}
                  className={`shrink-0 rounded-full border px-4 py-1.5 font-sans text-[10px] uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${
                    selectedCollection === 'ALL'
                      ? 'border-[#D8C3A5] bg-[#D8C3A5] text-[#0F0F11] font-medium'
                      : 'border-[#D8C3A5]/20 bg-[#161513] text-[#9E988E] hover:border-[#D8C3A5]/55 hover:text-[#F2EFE9]'
                  }`}
                >
                  All Series ({products.length})
                </button>
                {collections.map((col) => {
                  const active = selectedCollection === col.name;
                  return (
                    <button
                      key={col.name}
                      type="button"
                      onClick={() => setSelectedCollection(col.name)}
                      className={`shrink-0 rounded-full border px-4 py-1.5 font-sans text-[10px] uppercase tracking-[0.16em] transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#D8C3A5] bg-[#D8C3A5] text-[#0F0F11] font-medium'
                          : 'border-[#D8C3A5]/20 bg-[#161513] text-[#9E988E] hover:border-[#D8C3A5]/55 hover:text-[#F2EFE9]'
                      }`}
                    >
                      {col.name} ({col.count})
                    </button>
                  );
                })}
              </div>
            )}

            {limitedCount > 0 && limitedCount < products.length && (
              <button
                type="button"
                onClick={() => setLimitedOnly((prev) => !prev)}
                className={`shrink-0 self-start rounded-full border px-4 py-1.5 font-sans text-[10px] uppercase tracking-[0.18em] transition-colors whitespace-nowrap lg:self-auto ${
                  limitedOnly
                    ? 'border-[#D8C3A5] bg-[#D8C3A5]/20 text-[#D8C3A5]'
                    : 'border-[#D8C3A5]/20 bg-transparent text-[#9E988E] hover:border-[#D8C3A5]/50 hover:text-[#F2EFE9]'
                }`}
              >
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#D8C3A5] align-middle" />
                Limited Editions ({limitedCount})
              </button>
            )}
          </div>
        )}

        {/* Editorial Magazine Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-16 border border-[#D8C3A5]/15 bg-[#161513] px-6 py-20 text-center">
            <p className="font-serif text-2xl italic text-[#D8C3A5]">
              No pieces match this filter combination.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-6 border border-[#D8C3A5]/35 px-6 py-2.5 font-sans text-[10px] uppercase tracking-[0.22em] text-[#F2EFE9] hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-7">
            {filteredProducts.map((product, index) => {
              const pinned = isPinned(product.id);
              const inquiryOnly = isUponInquiry(product);
              const unitPrice = getUnitPrice(product);
              const hasStrike =
                !inquiryOnly &&
                product.pricing.is_on_sale &&
                product.pricing.regular_bdt !== null &&
                unitPrice !== null &&
                unitPrice < product.pricing.regular_bdt;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col border-b border-[#D8C3A5]/12 pb-6 transition-colors hover:border-[#D8C3A5]/40"
                >
                  {/* Image Frame */}
                  <div className="relative overflow-hidden border border-[#D8C3A5]/15 bg-[#161513]">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product, filteredProducts)}
                      className="block w-full text-left"
                      aria-label={`Open ${product.title} spotlight`}
                    >
                      <div
                        className={`w-full ${
                          index % 5 === 0 ? 'aspect-[4/5]' : 'aspect-[4/5]'
                        }`}
                      >
                        <ProductImage
                          src={product.media.image_url}
                          alt={product.title}
                          skuCode={product.sku_code}
                          vignette="subtle"
                          className="h-full w-full"
                          imgClassName="group-hover:scale-[1.05]"
                        />
                      </div>
                    </button>

                    {/* Top Left Minimal SKU & Limited Indicator */}
                    <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 bg-[#0F0F11]/65 px-2.5 py-1 backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D8C3A5]" />
                      <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#F2EFE9]/90 tabular-nums">
                        In Stock
                      </span>
                    </div>

                    {/* Top Right Bookmark Pin */}
                    <button
                      type="button"
                      onClick={() => onTogglePin(product)}
                      aria-label={
                        pinned
                          ? `Unpin ${product.title} from Moodboard`
                          : `Pin ${product.title} to Moodboard`
                      }
                      title={pinned ? 'Saved to Moodboard' : 'Pin to Moodboard'}
                      className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all ${
                        pinned
                          ? 'border-[#D8C3A5] bg-[#D8C3A5]/25 text-[#D8C3A5]'
                          : 'border-[#D8C3A5]/25 bg-[#0F0F11]/55 text-[#F2EFE9]/80 opacity-85 hover:opacity-100 hover:border-[#D8C3A5] hover:text-[#D8C3A5]'
                      }`}
                    >
                      <Bookmark
                        className="h-3.5 w-3.5"
                        strokeWidth={1.5}
                        fill={pinned ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  {/* Metadata */}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="truncate font-sans text-[9px] uppercase tracking-[0.2em] text-[#D8C3A5]/85">
                      {product.collection}
                    </span>
                    <span className="shrink-0 font-sans text-[9px] uppercase tracking-[0.18em] text-[#9E988E] tabular-nums">
                      {product.sku_code}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product, filteredProducts)}
                    className="mt-2 text-left"
                  >
                    <h3 className="font-serif text-[25px] font-light leading-[1.15] text-[#F2EFE9] transition-colors group-hover:text-[#D8C3A5]">
                      {product.title}
                    </h3>
                    {product.subtitle ? (
                      <p className="mt-1 line-clamp-1 font-serif text-[15px] italic text-[#9E988E]">
                        {product.subtitle}
                      </p>
                    ) : (
                      product.is_limited_edition && (
                        <p className="mt-1 font-sans text-[9px] uppercase tracking-[0.2em] text-[#9E988E]/80">
                          Limited Edition
                        </p>
                      )
                    )}
                  </button>

                  {/* Price & Quick Add Row */}
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span
                        className={`font-sans text-[12px] tracking-[0.1em] tabular-nums ${
                          inquiryOnly
                            ? 'italic font-serif text-[15px] text-[#D8C3A5]'
                            : 'font-medium text-[#F2EFE9]'
                        }`}
                      >
                        {inquiryOnly ? 'Upon Inquiry' : formatBDT(unitPrice)}
                      </span>
                      {hasStrike && (
                        <span className="font-sans text-[10px] text-[#9E988E] line-through tabular-nums">
                          {formatBDT(product.pricing.regular_bdt)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleCompare(product)}
                        aria-label={
                          isCompared(product.id)
                            ? `Remove ${product.title} from comparison`
                            : `Add ${product.title} to comparison`
                        }
                        title={isCompared(product.id) ? 'Queued for comparison' : 'Compare side by side'}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                          isCompared(product.id)
                            ? 'border-[#D8C3A5] bg-[#D8C3A5]/20 text-[#D8C3A5]'
                            : 'border-[#D8C3A5]/20 bg-transparent text-[#9E988E] hover:border-[#D8C3A5]/60 hover:text-[#D8C3A5]'
                        }`}
                      >
                        <Columns2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onAddToBag(product)}
                        aria-label={`Quick add ${product.title} to Inquiry Bag`}
                        title="Add to Inquiry Bag"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8C3A5]/30 bg-transparent text-[#D8C3A5] transition-all hover:border-[#D8C3A5] hover:bg-[#D8C3A5] hover:text-[#0F0F11]"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
