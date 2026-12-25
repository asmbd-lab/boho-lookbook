import { useState } from 'react';
import { ArrowRight, Bookmark, Plus } from 'lucide-react';
import type { ChapterEditorialContent } from '../data/editorial';
import type { CatalogProduct } from '../types/catalog';
import { formatBDT, getUnitPrice, isUponInquiry } from '../utils/catalog';
import { ProductImage } from './ProductImage';

interface ChapterSpreadProps {
  editorial: ChapterEditorialContent;
  products: CatalogProduct[];
  productMap: Map<number, CatalogProduct>;
  onOpenProduct: (product: CatalogProduct, list: CatalogProduct[]) => void;
  onAddToBag: (product: CatalogProduct) => void;
  onTogglePin: (product: CatalogProduct) => void;
  isPinned: (productId: number) => boolean;
  onScrollToGrid: () => void;
}

export function ChapterSpread({
  editorial,
  products,
  productMap,
  onOpenProduct,
  onAddToBag,
  onTogglePin,
  isPinned,
  onScrollToGrid,
}: ChapterSpreadProps) {
  const showcaseItems = editorial.featuredShowcaseIds
    .map((id) => productMap.get(id))
    .filter((p): p is CatalogProduct => Boolean(p));

  const coverProduct = productMap.get(editorial.coverProductId) ?? showcaseItems[0] ?? products[0];

  const [activeId, setActiveId] = useState<number>(showcaseItems[0]?.id ?? coverProduct.id);
  const activeProduct = productMap.get(activeId) ?? showcaseItems[0] ?? coverProduct;

  const hotspots = editorial.hotspotLayout
    .map((h) => {
      const product = productMap.get(h.productId);
      return product ? { ...h, product } : null;
    })
    .filter((item): item is { productId: number; x: number; y: number; product: CatalogProduct } => item !== null);

  return (
    <div>
      {/* Full-Bleed Chapter Cover */}
      <section className="relative flex min-h-[78svh] items-end overflow-hidden pt-24 pb-16 lg:min-h-[84svh] lg:pb-20">
        {coverProduct && (
          <div className="absolute inset-0">
            <ProductImage
              src={coverProduct.media.image_url}
              alt={`${editorial.titleLine1} ${editorial.titleLine2}`}
              skuCode={coverProduct.sku_code}
              eager
              vignette="none"
              className="h-full w-full"
              imgClassName="opacity-55 scale-[1.02]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0F0F11] via-[#0F0F11]/75 to-[#0F0F11]/35"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0F0F11] via-[#0F0F11]/20 to-[#0F0F11]/60"
              aria-hidden="true"
            />
          </div>
        )}

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-end lg:px-10">
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#D8C3A5]/60" aria-hidden="true" />
              <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#D8C3A5]">
                {editorial.eyebrow}
              </span>
            </div>
            <h1 className="font-serif text-[clamp(2.9rem,6vw,5.4rem)] font-light leading-[0.98] text-[#F2EFE9]">
              {editorial.titleLine1}
              <span className="block italic text-[#D8C3A5]">{editorial.titleLine2}</span>
            </h1>
            <p className="mt-5 max-w-xl font-serif text-xl italic leading-relaxed text-[#F2EFE9]/85 sm:text-2xl">
              {editorial.italicLead}
            </p>
            <p className="mt-4 max-w-xl font-sans text-[13px] font-light leading-[1.8] text-[#9E988E]">
              {editorial.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onScrollToGrid}
                className="group inline-flex items-center gap-3 border border-[#D8C3A5] bg-[#D8C3A5] px-7 py-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#0F0F11] transition-colors hover:bg-[#F2EFE9] hover:border-[#F2EFE9]"
              >
                Browse All {products.length} Pieces
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </button>
              <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5]/80 tabular-nums">
                In Stock · Ready for Inquiry
              </span>
            </div>
          </div>

          <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
            <div className="border-l border-[#D8C3A5]/25 pl-6 text-right">
              <p className="font-serif text-6xl font-light text-[#D8C3A5]/85 tabular-nums">
                {editorial.chapterNumber}
              </p>
              <p className="mt-1 font-sans text-[9px] uppercase tracking-[0.26em] text-[#9E988E]">
                Issue 03 · {products.length} Editions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Interactive Showcase (Hotspots + Floating Frosted-Glass Spotlight Card) */}
      <section className="border-t border-[#D8C3A5]/15 bg-[#161513] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]">
                Featured Interactive Showcase
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-[#F2EFE9] sm:text-4xl">
                Curated <span className="italic text-[#D8C3A5]">Spotlight Pieces</span>
              </h2>
            </div>
            <p className="font-sans text-[11px] font-light text-[#9E988E]">
              Select any pin or preview tile to inspect the live edition card.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            {/* Interactive Visual Stage with Hotspots */}
            <div className="relative overflow-hidden border border-[#D8C3A5]/20 bg-[#0F0F11] lg:col-span-7 xl:col-span-8">
              <div className="relative aspect-[16/11] w-full">
                <ProductImage
                  key={activeProduct.id}
                  src={activeProduct.media.image_url}
                  alt={activeProduct.title}
                  skuCode={activeProduct.sku_code}
                  vignette="editorial"
                  className="h-full w-full animate-fade-soft"
                />

                {/* Hotspot Pins */}
                {hotspots.map(({ product, x, y }, idx) => {
                  const isActive = product.id === activeProduct.id;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => setActiveId(product.id)}
                      style={{ left: `${x}%`, top: `${y}%` }}
                      aria-label={`Spotlight ${product.title}`}
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                        isActive ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all ${
                          isActive
                            ? 'border-[#D8C3A5] bg-[#D8C3A5] text-[#0F0F11] shadow-[0_0_24px_rgba(216,195,165,0.45)]'
                            : 'border-[#D8C3A5]/70 bg-[#181512]/70 text-[#F2EFE9] hover:border-[#D8C3A5]'
                        }`}
                      >
                        <span className="font-sans text-[10px] font-medium tabular-nums">
                          {idx + 1}
                        </span>
                      </span>
                      <span
                        className={`pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 whitespace-nowrap border border-[#D8C3A5]/25 bg-[#0F0F11]/90 px-2.5 py-1 font-sans text-[9px] uppercase tracking-[0.2em] text-[#F2EFE9] transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        {product.title}
                      </span>
                    </button>
                  );
                })}

                {/* Corner label */}
                <div className="absolute left-5 top-5 border border-[#D8C3A5]/20 bg-[#0F0F11]/70 px-3 py-1.5 backdrop-blur-md">
                  <span className="font-sans text-[9px] uppercase tracking-[0.24em] text-[#D8C3A5]">
                    Plate {editorial.chapterNumber} · Interactive View
                  </span>
                </div>
              </div>

              {/* Bottom Piece Selector Strip */}
              <div className="grid grid-cols-3 border-t border-[#D8C3A5]/15 sm:grid-cols-6">
                {showcaseItems.map((item) => {
                  const isActive = item.id === activeProduct.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className={`group relative overflow-hidden border-r border-[#D8C3A5]/10 last:border-r-0 p-2 text-left transition-colors ${
                        isActive ? 'bg-[#181512]' : 'bg-[#0F0F11] hover:bg-[#181512]/60'
                      }`}
                    >
                      <div className="aspect-square w-full overflow-hidden">
                        <ProductImage
                          src={item.media.image_url}
                          alt={item.title}
                          skuCode={item.sku_code}
                          vignette="none"
                          className="h-full w-full"
                          imgClassName={isActive ? 'opacity-100 scale-105' : 'opacity-55 group-hover:opacity-90'}
                        />
                      </div>
                      <p
                        className={`mt-1.5 truncate font-sans text-[9px] uppercase tracking-[0.16em] ${
                          isActive ? 'text-[#D8C3A5]' : 'text-[#9E988E]'
                        }`}
                      >
                        {item.title.split('|')[0].trim()}
                      </p>
                      {isActive && (
                        <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#D8C3A5]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Floating Frosted-Glass Spotlight Card */}
            <div className="flex flex-col justify-between border border-[#D8C3A5]/20 bg-[#181512]/75 p-6 backdrop-blur-md sm:p-8 lg:col-span-5 xl:col-span-4">
              <div key={activeProduct.id} className="animate-fade-soft">
                <div className="flex items-center justify-between border-b border-[#D8C3A5]/15 pb-4">
                  <span className="font-sans text-[9px] uppercase tracking-[0.24em] text-[#D8C3A5]">
                    {activeProduct.collection}
                  </span>
                  <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#9E988E] tabular-nums">
                    {activeProduct.sku_code}
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D8C3A5]" aria-hidden="true" />
                  <span className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#9E988E]">
                    In Stock{activeProduct.is_limited_edition ? ' · Limited Edition' : ''}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-4xl font-light leading-tight text-[#F2EFE9]">
                  {activeProduct.title}
                </h3>
                {activeProduct.subtitle && (
                  <p className="mt-1.5 font-serif text-lg italic text-[#D8C3A5]/85">
                    {activeProduct.subtitle}
                  </p>
                )}

                <div className="mt-5 h-px w-10 bg-[#D8C3A5]/45" aria-hidden="true" />

                <p className="mt-5 line-clamp-4 font-sans text-[12px] font-light leading-[1.8] text-[#F2EFE9]/75">
                  {activeProduct.short_description.split('\n')[0]}
                </p>

                {activeProduct.dimensions.length > 0 && (
                  <div className="mt-5 border-t border-[#D8C3A5]/10 pt-4">
                    <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#9E988E]">
                      Key Proportion
                    </p>
                    <p className="mt-1 font-sans text-[11px] font-light text-[#F2EFE9]/85 tabular-nums">
                      {activeProduct.dimensions[0]}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-8 border-t border-[#D8C3A5]/15 pt-6">
                <div className="mb-5 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#9E988E]">
                      Studio Price
                    </p>
                    <div className="mt-1 flex items-baseline gap-2.5">
                      <span className="font-sans text-lg font-medium tracking-[0.08em] text-[#F2EFE9] tabular-nums">
                        {isUponInquiry(activeProduct)
                          ? 'Upon Inquiry'
                          : formatBDT(getUnitPrice(activeProduct))}
                      </span>
                      {activeProduct.pricing.is_on_sale &&
                        activeProduct.pricing.regular_bdt !== null &&
                        activeProduct.pricing.sale_bdt !== null &&
                        activeProduct.pricing.sale_bdt < activeProduct.pricing.regular_bdt && (
                          <span className="font-sans text-[11px] text-[#9E988E] line-through tabular-nums">
                            {formatBDT(activeProduct.pricing.regular_bdt)}
                          </span>
                        )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onAddToBag(activeProduct)}
                    className="flex flex-1 items-center justify-center gap-2 border border-[#D8C3A5] bg-[#D8C3A5] px-4 py-3 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#0F0F11] transition-colors hover:bg-[#F2EFE9] hover:border-[#F2EFE9]"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => onTogglePin(activeProduct)}
                    className={`flex items-center justify-center gap-2 border px-4 py-3 font-sans text-[10px] uppercase tracking-[0.2em] transition-colors ${
                      isPinned(activeProduct.id)
                        ? 'border-[#D8C3A5] bg-[#D8C3A5]/15 text-[#D8C3A5]'
                        : 'border-[#D8C3A5]/30 text-[#F2EFE9] hover:border-[#D8C3A5] hover:text-[#D8C3A5]'
                    }`}
                  >
                    <Bookmark
                      className="h-3.5 w-3.5"
                      strokeWidth={1.5}
                      fill={isPinned(activeProduct.id) ? 'currentColor' : 'none'}
                    />
                    {isPinned(activeProduct.id) ? 'Pinned' : 'Pin'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProduct(activeProduct, showcaseItems)}
                  className="mt-4 w-full py-2 text-center font-sans text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5] transition-colors hover:text-[#F2EFE9]"
                >
                  Open Full Editorial Story →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mindful & Educational Interlude */}
      <section className="border-t border-[#D8C3A5]/15 bg-[#0F0F11] py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]">
                {editorial.interlude.kicker}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light leading-tight text-[#F2EFE9] sm:text-4xl">
                {editorial.interlude.heading}
              </h2>
              <blockquote className="mt-6 border-l border-[#D8C3A5]/45 pl-5 font-serif text-xl italic leading-relaxed text-[#D8C3A5]/90">
                “{editorial.interlude.pullQuote}”
              </blockquote>
            </div>

            <div className="space-y-5 lg:col-span-7">
              {editorial.interlude.body.map((para, idx) => (
                <p
                  key={idx}
                  className="font-sans text-[13px] font-light leading-[1.9] text-[#F2EFE9]/75"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-14 border-t border-[#D8C3A5]/15 pt-10">
            <p className="mb-7 font-sans text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]">
              {editorial.interlude.guideTitle}
            </p>
            <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
              {editorial.interlude.guides.map((guide) => (
                <div
                  key={guide.label}
                  className="border border-[#D8C3A5]/15 bg-[#161513] p-6 transition-colors hover:border-[#D8C3A5]/35"
                >
                  <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#D8C3A5]">
                    {guide.label}
                  </p>
                  <h3 className="mt-2.5 font-serif text-2xl font-light text-[#F2EFE9]">
                    {guide.title}
                  </h3>
                  <p className="mt-3 font-sans text-[12px] font-light leading-[1.8] text-[#9E988E]">
                    {guide.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
