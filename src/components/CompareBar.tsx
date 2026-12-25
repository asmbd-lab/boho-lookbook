import { ArrowRight, X } from 'lucide-react';
import type { CatalogProduct } from '../types/catalog';
import { ProductImage } from './ProductImage';

interface CompareBarProps {
  items: CatalogProduct[];
  onOpenCompare: () => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
}

export function CompareBar({
  items,
  onOpenCompare,
  onRemove,
  onClear,
}: CompareBarProps) {
  if (items.length === 0) return null;

  return (
    <div
      className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[#D8C3A5]/25 bg-[#161513]/95 backdrop-blur-md"
      role="region"
      aria-label="Comparison tray"
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5">
            {items.map((item) => (
              <div
                key={item.id}
                className="group relative h-10 w-10 shrink-0 overflow-hidden border border-[#D8C3A5]/30 bg-[#0F0F11]"
                title={item.title}
              >
                <ProductImage
                  src={item.media.image_url}
                  alt={item.title}
                  skuCode={item.sku_code}
                  vignette="none"
                  className="h-full w-full"
                />
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.title} from comparison`}
                  className="absolute inset-0 flex items-center justify-center bg-[#0F0F11]/75 text-[#F2EFE9] opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.8} />
                </button>
              </div>
            ))}
          </div>

          <div className="hidden min-w-0 sm:block">
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#D8C3A5] tabular-nums whitespace-nowrap">
              Comparing {items.length} of 4
            </p>
            <p className="truncate font-sans text-[10px] font-light text-[#9E988E]">
              {items.length < 2
                ? 'Add one more piece to compare side by side'
                : items.map((i) => i.title.split('|')[0].trim()).join(' · ')}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onClear}
            className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#9E988E] transition-colors hover:text-[#F2EFE9] whitespace-nowrap"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={onOpenCompare}
            className="inline-flex items-center gap-2 border border-[#D8C3A5] bg-[#D8C3A5] px-4 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#0F0F11] transition-colors hover:border-[#F2EFE9] hover:bg-[#F2EFE9] whitespace-nowrap"
          >
            <span className="hidden sm:inline">Open Comparison</span>
            <span className="sm:hidden tabular-nums">Compare ({items.length})</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </div>
  );
}
