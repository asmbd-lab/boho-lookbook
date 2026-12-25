import { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import type { CatalogProduct } from '../types/catalog';
import {
  extractMaterialHint,
  formatBDT,
  getUnitPrice,
  isUponInquiry,
} from '../utils/catalog';
import { ProductImage } from './ProductImage';

interface SearchModalProps {
  isOpen: boolean;
  products: CatalogProduct[];
  onClose: () => void;
  onSelectProduct: (product: CatalogProduct, resultsList: CatalogProduct[]) => void;
  onAddToBag: (product: CatalogProduct) => void;
}

const SUGGESTIONS = ['SILENCE', 'ORAH', 'RAYAA', 'Macramé', 'Coffee', 'Beads', '#6877'];

export function SearchModal({
  isOpen,
  products,
  onClose,
  onSelectProduct,
  onAddToBag,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setTimeout(() => inputRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const indexed = useMemo(
    () =>
      products.map((product) => ({
        product,
        material: extractMaterialHint(product),
        haystack: [
          product.title,
          product.subtitle,
          product.sku_code,
          String(product.id),
          product.collection,
          product.chapter_label,
          extractMaterialHint(product),
          product.short_description,
        ]
          .join(' ')
          .toLowerCase(),
      })),
    [products]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return indexed.slice(0, 12);
    const terms = q.split(/\s+/).filter(Boolean);
    return indexed.filter((entry) => terms.every((t) => entry.haystack.includes(t)));
  }, [indexed, query]);

  if (!isOpen) return null;

  const resultProducts = results.map((r) => r.product);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#0F0F11]/95 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Search BOHO Catalog"
    >
      <div className="mx-auto flex h-full w-full max-w-[1160px] flex-col px-4 py-6 sm:px-6 sm:py-10">
        {/* Search Input Header */}
        <div className="flex items-center gap-4 border-b border-[#D8C3A5]/30 pb-5">
          <Search className="h-5 w-5 shrink-0 text-[#D8C3A5]" strokeWidth={1.4} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, SKU (#ID), collection, or material..."
            className="w-full bg-transparent font-serif text-2xl font-light text-[#F2EFE9] placeholder:text-[#9E988E]/70 focus:outline-none sm:text-3xl"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="shrink-0 font-sans text-[10px] uppercase tracking-[0.2em] text-[#9E988E] hover:text-[#F2EFE9]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D8C3A5]/25 text-[#F2EFE9] hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Suggestions & Result Count */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#9E988E]">
              Try:
            </span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="rounded-full border border-[#D8C3A5]/20 px-3 py-1 font-sans text-[10px] tracking-[0.12em] text-[#D8C3A5]/85 transition-colors hover:border-[#D8C3A5] hover:bg-[#D8C3A5]/10"
              >
                {s}
              </button>
            ))}
          </div>

          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#9E988E] tabular-nums">
            {query.trim()
              ? `${results.length} matching ${results.length === 1 ? 'piece' : 'pieces'}`
              : `Featured Preview (${products.length} total)`}
          </p>
        </div>

        {/* Results Grid */}
        <div className="mt-7 flex-1 overflow-y-auto pr-1">
          {results.length === 0 ? (
            <div className="border border-[#D8C3A5]/15 bg-[#161513] px-6 py-16 text-center">
              <p className="font-serif text-2xl italic text-[#D8C3A5]">
                No pieces found for “{query}”.
              </p>
              <p className="mt-2 font-sans text-[12px] font-light text-[#9E988E]">
                Try searching a collection name like “SILENCE” or “Old Mocha”, a material like “jute”, or a SKU code.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map(({ product, material }) => (
                <div
                  key={product.id}
                  className="group flex items-center gap-4 border border-[#D8C3A5]/15 bg-[#161513] p-3 transition-colors hover:border-[#D8C3A5]/45"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product, resultProducts);
                      onClose();
                    }}
                    className="h-20 w-20 shrink-0 overflow-hidden border border-[#D8C3A5]/15"
                  >
                    <ProductImage
                      src={product.media.image_url}
                      alt={product.title}
                      skuCode={product.sku_code}
                      vignette="none"
                      className="h-full w-full"
                      imgClassName="group-hover:scale-105"
                    />
                  </button>

                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProduct(product, resultProducts);
                        onClose();
                      }}
                      className="block w-full text-left"
                    >
                      <p className="truncate font-sans text-[9px] uppercase tracking-[0.18em] text-[#D8C3A5]">
                        {product.collection} · {product.sku_code}
                      </p>
                      <h3 className="mt-0.5 truncate font-serif text-xl font-light text-[#F2EFE9] group-hover:text-[#D8C3A5]">
                        {product.title}
                      </h3>
                      <p className="truncate font-sans text-[10px] font-light text-[#9E988E]">
                        {material}
                      </p>
                    </button>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] tabular-nums ${
                          isUponInquiry(product)
                            ? 'font-serif italic text-[13px] text-[#D8C3A5]'
                            : 'font-sans font-medium text-[#F2EFE9]'
                        }`}
                      >
                        {isUponInquiry(product)
                          ? 'Upon Inquiry'
                          : formatBDT(getUnitPrice(product))}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddToBag(product)}
                        aria-label={`Add ${product.title} to Inquiry Bag`}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D8C3A5]/30 text-[#D8C3A5] hover:border-[#D8C3A5] hover:bg-[#D8C3A5] hover:text-[#0F0F11]"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
