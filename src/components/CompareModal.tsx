import { useEffect } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import type { CatalogProduct } from '../types/catalog';
import {
  extractMaterialHint,
  formatBDT,
  formatHeightInches,
  getSavingsPercent,
  getUnitPrice,
  isUponInquiry,
  normalizeDimensions,
} from '../utils/catalog';
import { ProductImage } from './ProductImage';

interface CompareModalProps {
  isOpen: boolean;
  items: CatalogProduct[];
  onClose: () => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
  onAddToBag: (product: CatalogProduct) => void;
  onOpenProduct: (product: CatalogProduct, list: CatalogProduct[]) => void;
}

export function CompareModal({
  isOpen,
  items,
  onClose,
  onRemove,
  onClear,
  onAddToBag,
  onOpenProduct,
}: CompareModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex flex-col bg-[#0F0F11]/98 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Side-by-side piece comparison"
    >
      {/* Top Bar */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#D8C3A5]/15 px-4 sm:px-6 lg:px-10">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]">
            Side-by-Side Comparison
          </p>
          <p className="hidden font-sans text-[10px] font-light text-[#9E988E] tabular-nums sm:block">
            {items.length} of 4 studio slots filled
          </p>
        </div>

        <div className="flex items-center gap-3">
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#9E988E] hover:text-[#F2EFE9]"
            >
              Clear All
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="flex h-9 items-center gap-2 border border-[#D8C3A5]/25 px-3.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9] hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
          >
            <span className="hidden sm:inline">Close</span>
            <X className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Comparison Matrix */}
      <div className="flex-1 overflow-auto px-4 py-8 sm:px-6 lg:px-10">
        {items.length === 0 ? (
          <div className="mx-auto mt-20 max-w-md border border-[#D8C3A5]/15 bg-[#161513] p-12 text-center">
            <p className="font-serif text-3xl font-light italic text-[#D8C3A5]">
              No pieces selected.
            </p>
            <p className="mt-3 font-sans text-[12px] font-light leading-relaxed text-[#9E988E]">
              Use the Compare toggle on any catalog card or inside Product Spotlight to
              place up to four pieces side by side.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 border border-[#D8C3A5]/35 px-6 py-2.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9] hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
            >
              Return to Lookbook
            </button>
          </div>
        ) : (
          <div className="mx-auto max-w-[1440px]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D8C3A5]/20 align-top">
                  <th className="sticky left-0 z-10 w-40 bg-[#0F0F11] py-4 pr-6 font-sans text-[10px] font-normal uppercase tracking-[0.22em] text-[#9E988E] sm:w-48">
                    Specification
                  </th>
                  {items.map((product) => (
                    <th
                      key={product.id}
                      className="min-w-[200px] max-w-[280px] px-4 pb-6 pt-2 font-normal"
                    >
                      <div className="relative overflow-hidden border border-[#D8C3A5]/20 bg-[#161513]">
                        <button
                          type="button"
                          onClick={() => {
                            onOpenProduct(product, items);
                            onClose();
                          }}
                          className="block w-full"
                        >
                          <div className="aspect-[4/5] w-full">
                            <ProductImage
                              src={product.media.image_url}
                              alt={product.title}
                              skuCode={product.sku_code}
                              vignette="subtle"
                              className="h-full w-full"
                            />
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          aria-label={`Remove ${product.title}`}
                          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#D8C3A5]/25 bg-[#0F0F11]/75 text-[#F2EFE9]/80 backdrop-blur-md hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.4} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onOpenProduct(product, items);
                          onClose();
                        }}
                        className="mt-4 block text-left"
                      >
                        <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#D8C3A5]">
                          {product.collection}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-light text-[#F2EFE9] hover:text-[#D8C3A5]">
                          {product.title}
                        </h3>
                        {product.subtitle && (
                          <p className="mt-0.5 font-serif text-sm italic text-[#9E988E]">
                            {product.subtitle}
                          </p>
                        )}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#D8C3A5]/12 font-sans text-[12px] font-light">
                {/* SKU & Chapter */}
                <tr>
                  <td className="sticky left-0 z-10 bg-[#0F0F11] py-4 pr-6 text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                    SKU & Chapter
                  </td>
                  {items.map((p) => (
                    <td key={p.id} className="px-4 py-4 text-[#F2EFE9]/85 tabular-nums">
                      <span>{p.sku_code}</span>
                      <span className="mx-2 text-[#9E988E]">·</span>
                      <span className="text-[#9E988E]">{p.chapter_label}</span>
                    </td>
                  ))}
                </tr>

                {/* Price */}
                <tr>
                  <td className="sticky left-0 z-10 bg-[#0F0F11] py-4 pr-6 text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                    Studio Price
                  </td>
                  {items.map((p) => {
                    const inquiry = isUponInquiry(p);
                    const unit = getUnitPrice(p);
                    const savings = getSavingsPercent(p);
                    return (
                      <td key={p.id} className="px-4 py-4">
                        {inquiry ? (
                          <span className="font-serif text-lg italic text-[#D8C3A5]">
                            Upon Inquiry
                          </span>
                        ) : (
                          <div className="space-y-1">
                            <p className="text-[14px] font-medium text-[#F2EFE9] tabular-nums">
                              {formatBDT(unit)}
                            </p>
                            {p.pricing.is_on_sale &&
                              p.pricing.regular_bdt !== null &&
                              unit !== null &&
                              unit < p.pricing.regular_bdt && (
                                <p className="text-[10px] text-[#9E988E] tabular-nums">
                                  <span className="line-through">
                                    {formatBDT(p.pricing.regular_bdt)}
                                  </span>
                                  {savings ? (
                                    <span className="ml-2 text-[#D8C3A5]">
                                      Save {savings}%
                                    </span>
                                  ) : null}
                                </p>
                              )}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>

                {/* Material */}
                <tr>
                  <td className="sticky left-0 z-10 bg-[#0F0F11] py-4 pr-6 text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                    Primary Material
                  </td>
                  {items.map((p) => (
                    <td key={p.id} className="px-4 py-4 text-[#F2EFE9]/85">
                      {extractMaterialHint(p)}
                    </td>
                  ))}
                </tr>

                {/* Parsed Height */}
                <tr>
                  <td className="sticky left-0 z-10 bg-[#0F0F11] py-4 pr-6 text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                    Overall Height
                  </td>
                  {items.map((p) => (
                    <td key={p.id} className="px-4 py-4 text-[#F2EFE9]/90 tabular-nums">
                      {formatHeightInches(p)}
                    </td>
                  ))}
                </tr>

                {/* Full Dimensions */}
                <tr className="align-top">
                  <td className="sticky left-0 z-10 bg-[#0F0F11] py-4 pr-6 text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                    Dimensions
                  </td>
                  {items.map((p) => {
                    const dims = normalizeDimensions(p.dimensions);
                    return (
                      <td key={p.id} className="px-4 py-4 text-[#9E988E] tabular-nums">
                        {dims.length > 0 ? (
                          <ul className="space-y-1">
                            {dims.slice(0, 6).map((d, i) => (
                              <li key={i} className="text-[11px] leading-relaxed">
                                {d}
                              </li>
                            ))}
                            {dims.length > 6 && (
                              <li className="font-serif text-xs italic text-[#D8C3A5]/80">
                                +{dims.length - 6} more specs in Spotlight
                              </li>
                            )}
                          </ul>
                        ) : (
                          <span>Available upon inquiry</span>
                        )}
                      </td>
                    );
                  })}
                </tr>

                {/* Edition Status */}
                <tr>
                  <td className="sticky left-0 z-10 bg-[#0F0F11] py-4 pr-6 text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                    Edition Status
                  </td>
                  {items.map((p) => (
                    <td key={p.id} className="px-4 py-4 text-[#F2EFE9]/85">
                      {p.is_limited_edition ? 'Limited Edition · In Stock' : 'Core Collection · In Stock'}
                    </td>
                  ))}
                </tr>

                {/* Actions */}
                <tr>
                  <td className="sticky left-0 z-10 bg-[#0F0F11] py-6 pr-6 text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                    Actions
                  </td>
                  {items.map((p) => (
                    <td key={p.id} className="px-4 py-6">
                      <div className="flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => onAddToBag(p)}
                          className="inline-flex items-center justify-center gap-2 border border-[#D8C3A5] bg-[#D8C3A5] px-4 py-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#0F0F11] hover:border-[#F2EFE9] hover:bg-[#F2EFE9]"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
                          Add to Bag
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onOpenProduct(p, items);
                            onClose();
                          }}
                          className="border border-[#D8C3A5]/25 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.2em] text-[#D8C3A5] hover:border-[#D8C3A5] hover:text-[#F2EFE9]"
                        >
                          Open Full Story
                        </button>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
