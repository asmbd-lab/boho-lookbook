import { useEffect, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Columns2,
  Leaf,
  Package,
  Plus,
  Printer,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { CRAFT_BADGES } from '../data/editorial';
import type { CatalogProduct } from '../types/catalog';
import {
  cleanDescriptionForDisplay,
  formatBDT,
  getCuratedPairings,
  getSavingsPercent,
  getUnitPrice,
  isUponInquiry,
  normalizeDimensions,
} from '../utils/catalog';
import { ProductImage } from './ProductImage';

interface ProductSpotlightProps {
  product: CatalogProduct;
  allProducts: CatalogProduct[];
  siblingList: CatalogProduct[];
  onSelectProduct: (product: CatalogProduct) => void;
  onClose: () => void;
  onAddToBag: (product: CatalogProduct) => void;
  onAddManyToBag: (products: CatalogProduct[]) => void;
  onTogglePin: (product: CatalogProduct) => void;
  isPinned: boolean;
  onToggleCompare: (product: CatalogProduct) => void;
  isCompared: boolean;
  onPrintSpec: (product: CatalogProduct) => void;
}

const BADGE_ICONS = [Sparkles, Leaf, Package, ShieldCheck];

export function ProductSpotlight({
  product,
  allProducts,
  siblingList,
  onSelectProduct,
  onClose,
  onAddToBag,
  onAddManyToBag,
  onTogglePin,
  isPinned,
  onToggleCompare,
  isCompared,
  onPrintSpec,
}: ProductSpotlightProps) {
  const filmstripRef = useRef<HTMLDivElement>(null);
  const currentIndex = useMemo(
    () => siblingList.findIndex((p) => p.id === product.id),
    [siblingList, product.id]
  );

  const goPrev = () => {
    if (siblingList.length <= 1 || currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + siblingList.length) % siblingList.length;
    onSelectProduct(siblingList[prevIdx]);
  };

  const goNext = () => {
    if (siblingList.length <= 1 || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % siblingList.length;
    onSelectProduct(siblingList[nextIdx]);
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  useEffect(() => {
    const activeThumb = filmstripRef.current?.querySelector<HTMLButtonElement>(
      `[data-thumb-id="${product.id}"]`
    );
    activeThumb?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [product.id]);

  const { paragraphs, details } = useMemo(
    () => cleanDescriptionForDisplay(product),
    [product]
  );
  const dimensions = useMemo(
    () => normalizeDimensions(product.dimensions),
    [product.dimensions]
  );
  const pairings = useMemo(
    () => getCuratedPairings(product, allProducts),
    [product, allProducts]
  );

  const inquiryOnly = isUponInquiry(product);
  const unitPrice = getUnitPrice(product);
  const savings = getSavingsPercent(product);

  const displayPos = currentIndex >= 0 ? currentIndex + 1 : 1;
  const displayTotal = siblingList.length || 1;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#0F0F11]/98 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.title} Editorial Spotlight`}
    >
      {/* Top Spotlight Chrome */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#D8C3A5]/15 px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5] truncate">
            {product.chapter_label}
          </span>
          <span className="hidden h-3 w-px bg-[#D8C3A5]/25 sm:inline-block" aria-hidden="true" />
          <span className="hidden font-sans text-[10px] uppercase tracking-[0.2em] text-[#9E988E] tabular-nums sm:inline-block">
            {product.sku_code}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {siblingList.length > 1 && (
            <div className="mr-2 hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous piece"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8C3A5]/25 text-[#F2EFE9]/80 transition-colors hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next piece"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8C3A5]/25 text-[#F2EFE9]/80 transition-colors hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
              >
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close spotlight"
            className="flex h-9 items-center gap-2 border border-[#D8C3A5]/25 px-3.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9] transition-colors hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
          >
            <span className="hidden sm:inline">Close</span>
            <X className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Main Split Editorial View */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto grid min-h-full max-w-[1440px] lg:grid-cols-12">
          {/* Left: Hero Product Visual */}
          <div className="relative flex items-center justify-center bg-[#161513] lg:col-span-6 xl:col-span-7">
            <div className="relative h-[52svh] w-full sm:h-[62svh] lg:h-full lg:min-h-[600px]">
              <ProductImage
                key={product.id}
                src={product.media.image_url}
                alt={product.title}
                skuCode={product.sku_code}
                eager
                vignette="none"
                className="h-full w-full animate-fade-soft"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F11]/60 via-transparent to-[#0F0F11]/20 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0F0F11]/75"
                aria-hidden="true"
              />
            </div>

            {/* Subtle left bottom provenance watermark */}
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 border border-[#D8C3A5]/25 bg-[#0F0F11]/70 px-3 py-1.5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D8C3A5]" />
                <span className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#F2EFE9]">
                  In Stock · {product.sku_code}
                </span>
              </div>
              {product.is_limited_edition && (
                <span className="border border-[#D8C3A5]/30 bg-[#181512]/80 px-3 py-1.5 font-sans text-[9px] uppercase tracking-[0.22em] text-[#D8C3A5] backdrop-blur-md">
                  Limited Edition
                </span>
              )}
            </div>
          </div>

          {/* Right: Editorial Typography & Specs */}
          <div className="flex flex-col px-5 py-8 sm:px-8 sm:py-10 lg:col-span-6 lg:px-12 lg:py-12 xl:col-span-5">
            <div key={product.id} className="animate-fade-soft">
              <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]">
                {product.collection}
              </p>

              <h2 className="mt-3 font-serif text-[clamp(2.3rem,4.2vw,3.8rem)] font-light leading-[1.06] text-[#F2EFE9]">
                {product.title}
              </h2>

              {product.subtitle && (
                <p className="mt-2 font-serif text-xl italic text-[#D8C3A5]/90">
                  {product.subtitle}
                </p>
              )}

              {/* Pricing Block */}
              <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y border-[#D8C3A5]/15 py-5">
                {inquiryOnly ? (
                  <div>
                    <p className="font-serif text-3xl italic text-[#D8C3A5]">Upon Inquiry</p>
                    <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.18em] text-[#9E988E]">
                      Add to Inquiry Bag to request studio pricing & lead time
                    </p>
                  </div>
                ) : (
                  <>
                    <span className="font-sans text-2xl font-medium tracking-[0.06em] text-[#F2EFE9] tabular-nums">
                      {formatBDT(unitPrice)}
                    </span>
                    {product.pricing.is_on_sale &&
                      product.pricing.regular_bdt !== null &&
                      unitPrice !== null &&
                      unitPrice < product.pricing.regular_bdt && (
                        <span className="font-sans text-sm text-[#9E988E] line-through tabular-nums">
                          {formatBDT(product.pricing.regular_bdt)}
                        </span>
                      )}
                    {savings !== null && savings > 0 && (
                      <span className="border border-[#D8C3A5]/30 px-2 py-0.5 font-sans text-[9px] uppercase tracking-[0.18em] text-[#D8C3A5] tabular-nums">
                        Save {savings}%
                      </span>
                    )}
                  </>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onAddToBag(product)}
                  className="flex flex-1 items-center justify-center gap-2.5 border border-[#D8C3A5] bg-[#D8C3A5] px-6 py-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#0F0F11] transition-colors hover:bg-[#F2EFE9] hover:border-[#F2EFE9]"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
                  Add to Inquiry Bag
                </button>
                <button
                  type="button"
                  onClick={() => onTogglePin(product)}
                  className={`flex items-center justify-center gap-2 border px-5 py-3.5 font-sans text-[10px] uppercase tracking-[0.2em] transition-colors ${
                    isPinned
                      ? 'border-[#D8C3A5] bg-[#D8C3A5]/15 text-[#D8C3A5]'
                      : 'border-[#D8C3A5]/30 text-[#F2EFE9] hover:border-[#D8C3A5] hover:text-[#D8C3A5]'
                  }`}
                >
                  <Bookmark
                    className="h-3.5 w-3.5"
                    strokeWidth={1.5}
                    fill={isPinned ? 'currentColor' : 'none'}
                  />
                  {isPinned ? 'Pinned' : 'Pin to Moodboard'}
                </button>
              </div>

              {/* Secondary Utility Actions: Compare & Print Spec Sheet */}
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#D8C3A5]/12 pb-4">
                <button
                  type="button"
                  onClick={() => onToggleCompare(product)}
                  className={`inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.2em] transition-colors ${
                    isCompared ? 'text-[#D8C3A5]' : 'text-[#9E988E] hover:text-[#F2EFE9]'
                  }`}
                >
                  <Columns2 className="h-3.5 w-3.5" strokeWidth={1.4} />
                  {isCompared ? 'In Comparison Tray' : 'Compare Side by Side'}
                </button>
                <button
                  type="button"
                  onClick={() => onPrintSpec(product)}
                  className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.2em] text-[#9E988E] transition-colors hover:text-[#D8C3A5]"
                >
                  <Printer className="h-3.5 w-3.5" strokeWidth={1.4} />
                  Print Spec Sheet
                </button>
              </div>

              {/* Editorial Story */}
              {paragraphs.length > 0 && (
                <div className="mt-8 space-y-4">
                  <h3 className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]">
                    The Story
                  </h3>
                  {paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className="font-sans text-[12.5px] font-light leading-[1.85] text-[#F2EFE9]/80"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              )}

              {/* Structured Dimensions */}
              {dimensions.length > 0 && (
                <div className="mt-8 border-t border-[#D8C3A5]/15 pt-6">
                  <h3 className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]">
                    Dimensions & Proportions
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {dimensions.map((line, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 font-sans text-[12px] font-light text-[#F2EFE9]/85 tabular-nums"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D8C3A5]/65"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 font-serif text-sm italic text-[#9E988E]">
                    Slight variations in proportion and patina reflect the handmade nature of each piece.
                  </p>
                </div>
              )}

              {/* Material & Finish Details */}
              {details.length > 0 && (
                <div className="mt-8 border-t border-[#D8C3A5]/15 pt-6">
                  <h3 className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]">
                    Material Notes
                  </h3>
                  <dl className="mt-4 divide-y divide-[#D8C3A5]/10">
                    {details.map((item, i) => (
                      <div key={i} className="grid grid-cols-3 gap-4 py-2.5">
                        <dt className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#9E988E]">
                          {item.label}
                        </dt>
                        <dd className="col-span-2 font-sans text-[12px] font-light text-[#F2EFE9]/85">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Craft Badges */}
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#D8C3A5]/15 pt-6">
                {CRAFT_BADGES.map((badge, idx) => {
                  const Icon = BADGE_ICONS[idx % BADGE_ICONS.length];
                  return (
                    <div
                      key={badge.label}
                      className="border border-[#D8C3A5]/12 bg-[#161513] p-3.5"
                    >
                      <div className="flex items-center gap-2 text-[#D8C3A5]">
                        <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.4} />
                        <span className="font-sans text-[9px] uppercase tracking-[0.18em]">
                          {badge.label}
                        </span>
                      </div>
                      <p className="mt-1.5 font-sans text-[10px] font-light text-[#9E988E]">
                        {badge.sub}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Curated Room Pairings ("Style With") */}
              {pairings.length > 0 && (
                <div className="mt-9 border-t border-[#D8C3A5]/15 pt-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]">
                        Style With · Room Pairing
                      </h3>
                      <p className="mt-1 font-serif text-sm italic text-[#9E988E]">
                        Curated silhouettes from across Issue 03
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddManyToBag([product, ...pairings])}
                      className="border border-[#D8C3A5]/35 px-3 py-1.5 font-sans text-[9px] uppercase tracking-[0.18em] text-[#D8C3A5] transition-colors hover:border-[#D8C3A5] hover:bg-[#D8C3A5] hover:text-[#0F0F11] whitespace-nowrap"
                    >
                      Add Complete Trio
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {pairings.map((pair) => (
                      <button
                        key={pair.id}
                        type="button"
                        onClick={() => onSelectProduct(pair)}
                        className="group flex flex-col border border-[#D8C3A5]/15 bg-[#161513] p-2 text-left transition-colors hover:border-[#D8C3A5]/45"
                      >
                        <div className="aspect-[4/5] w-full overflow-hidden">
                          <ProductImage
                            src={pair.media.image_url}
                            alt={pair.title}
                            skuCode={pair.sku_code}
                            vignette="subtle"
                            className="h-full w-full"
                            imgClassName="group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-2 truncate font-serif text-sm font-light text-[#F2EFE9] group-hover:text-[#D8C3A5]">
                          {pair.title.split('|')[0].trim()}
                        </p>
                        <p className="truncate font-sans text-[8.5px] text-[#9E988E] tabular-nums">
                          {isUponInquiry(pair)
                            ? 'Upon Inquiry'
                            : formatBDT(getUnitPrice(pair))}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* View on Store External Link */}
              {product.media.permalink && (
                <div className="mt-7 pt-2">
                  <a
                    href={product.media.permalink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-b border-[#D8C3A5]/35 pb-1 font-sans text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5] transition-colors hover:border-[#D8C3A5] hover:text-[#F2EFE9]"
                  >
                    View on Official Store
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Filmstrip Bar (01 / XX) */}
      {siblingList.length > 1 && (
        <div className="shrink-0 border-t border-[#D8C3A5]/15 bg-[#161513]/95 px-4 py-3 sm:px-6 lg:px-10">
          <div className="mx-auto flex max-w-[1440px] items-center gap-5">
            <div className="flex shrink-0 items-center gap-3 font-sans text-[10px] uppercase tracking-[0.22em] tabular-nums">
              <span className="text-[#D8C3A5]">{String(displayPos).padStart(2, '0')}</span>
              <span className="text-[#9E988E]">/</span>
              <span className="text-[#9E988E]">{String(displayTotal).padStart(2, '0')}</span>
            </div>

            <div
              ref={filmstripRef}
              className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto"
            >
              {siblingList.map((item) => {
                const isActive = item.id === product.id;
                return (
                  <button
                    key={item.id}
                    data-thumb-id={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    title={item.title}
                    className={`relative h-12 w-12 shrink-0 overflow-hidden border transition-all ${
                      isActive
                        ? 'border-[#D8C3A5] scale-[1.04]'
                        : 'border-[#D8C3A5]/15 opacity-50 hover:opacity-90'
                    }`}
                  >
                    <ProductImage
                      src={item.media.image_url}
                      alt={item.title}
                      skuCode={item.sku_code}
                      vignette="none"
                      className="h-full w-full"
                    />
                  </button>
                );
              })}
            </div>

            <div className="hidden shrink-0 items-center gap-2 md:flex">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous piece"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8C3A5]/25 text-[#F2EFE9]/80 hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next piece"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8C3A5]/25 text-[#F2EFE9]/80 hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
              >
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
