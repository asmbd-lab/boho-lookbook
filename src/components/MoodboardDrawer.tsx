import { useEffect, useState } from 'react';
import { Bookmark, Link2, Plus, Printer, Trash2, X } from 'lucide-react';
import type { CatalogProduct } from '../types/catalog';
import { formatBDT, getUnitPrice, isUponInquiry } from '../utils/catalog';
import { ProductImage } from './ProductImage';

interface MoodboardDrawerProps {
  isOpen: boolean;
  pinnedProducts: CatalogProduct[];
  onClose: () => void;
  onRemovePin: (product: CatalogProduct) => void;
  onMoveToBag: (product: CatalogProduct) => void;
  onOpenProduct: (product: CatalogProduct, list: CatalogProduct[]) => void;
  onClearAll: () => void;
  onCopyShareLink: () => void;
  onPrintBoard: () => void;
  sharedNoticeCount?: number;
  onMergeShared?: () => void;
  onReplaceWithShared?: () => void;
  onDismissShared?: () => void;
}

export function MoodboardDrawer({
  isOpen,
  pinnedProducts,
  onClose,
  onRemovePin,
  onMoveToBag,
  onOpenProduct,
  onClearAll,
  onCopyShareLink,
  onPrintBoard,
  sharedNoticeCount = 0,
  onMergeShared,
  onReplaceWithShared,
  onDismissShared,
}: MoodboardDrawerProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setConfirmClear(false);
      return;
    }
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
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Moodboard"
    >
      <div
        className="absolute inset-0 bg-[#0F0F11]/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <aside className="animate-slide-right relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#D8C3A5]/20 bg-[#161513]">
        <div className="flex items-center justify-between border-b border-[#D8C3A5]/15 px-6 py-5">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]">
              Saved Moodboard
            </p>
            <p className="mt-0.5 font-sans text-[11px] font-light text-[#9E988E] tabular-nums">
              {pinnedProducts.length} pinned {pinnedProducts.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close moodboard"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8C3A5]/25 text-[#F2EFE9] hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {sharedNoticeCount > 0 && (
          <div className="border-b border-[#D8C3A5]/25 bg-[#181512] px-6 py-4">
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#D8C3A5] tabular-nums">
              Shared Moodboard · {sharedNoticeCount} {sharedNoticeCount === 1 ? 'Piece' : 'Pieces'}
            </p>
            <p className="mt-1 font-sans text-[11px] font-light text-[#9E988E]">
              Someone shared a curated selection with you. Choose how to save it.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onMergeShared}
                className="border border-[#D8C3A5] bg-[#D8C3A5] px-3 py-1.5 font-sans text-[9px] font-medium uppercase tracking-[0.18em] text-[#0F0F11] hover:bg-[#F2EFE9]"
              >
                Merge With Mine
              </button>
              <button
                type="button"
                onClick={onReplaceWithShared}
                className="border border-[#D8C3A5]/35 px-3 py-1.5 font-sans text-[9px] uppercase tracking-[0.18em] text-[#D8C3A5] hover:border-[#D8C3A5]"
              >
                Replace Board
              </button>
              <button
                type="button"
                onClick={onDismissShared}
                className="px-2 py-1.5 font-sans text-[9px] uppercase tracking-[0.18em] text-[#9E988E] hover:text-[#F2EFE9]"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {pinnedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D8C3A5]/25 text-[#D8C3A5]/70">
                <Bookmark className="h-5 w-5" strokeWidth={1.3} />
              </div>
              <p className="mt-5 font-serif text-2xl italic text-[#F2EFE9]">
                Your moodboard is quiet.
              </p>
              <p className="mt-2 max-w-xs font-sans text-[12px] font-light leading-relaxed text-[#9E988E]">
                Tap the bookmark icon on any vessel, lamp, or pendant to curate your own
                visual study.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {pinnedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col border border-[#D8C3A5]/15 bg-[#0F0F11] p-2.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onOpenProduct(product, pinnedProducts);
                      onClose();
                    }}
                    className="relative aspect-[4/5] w-full overflow-hidden"
                  >
                    <ProductImage
                      src={product.media.image_url}
                      alt={product.title}
                      skuCode={product.sku_code}
                      vignette="subtle"
                      className="h-full w-full"
                    />
                  </button>

                  <p className="mt-2.5 truncate font-sans text-[8.5px] uppercase tracking-[0.18em] text-[#D8C3A5]">
                    {product.sku_code}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenProduct(product, pinnedProducts);
                      onClose();
                    }}
                    className="mt-0.5 truncate text-left font-serif text-lg font-light text-[#F2EFE9] hover:text-[#D8C3A5]"
                  >
                    {product.title}
                  </button>
                  <p className="mt-0.5 font-sans text-[10px] text-[#9E988E] tabular-nums">
                    {isUponInquiry(product)
                      ? 'Upon Inquiry'
                      : formatBDT(getUnitPrice(product))}
                  </p>

                  <div className="mt-3 flex items-center gap-1.5 pt-2 border-t border-[#D8C3A5]/10">
                    <button
                      type="button"
                      onClick={() => onMoveToBag(product)}
                      className="flex flex-1 items-center justify-center gap-1 border border-[#D8C3A5]/35 py-1.5 font-sans text-[9px] uppercase tracking-[0.16em] text-[#D8C3A5] transition-colors hover:bg-[#D8C3A5] hover:text-[#0F0F11]"
                    >
                      <Plus className="h-3 w-3" strokeWidth={1.6} />
                      Add to Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemovePin(product)}
                      aria-label={`Remove ${product.title} from moodboard`}
                      className="flex h-7 w-7 items-center justify-center border border-[#D8C3A5]/15 text-[#9E988E] hover:border-[#D8C3A5]/45 hover:text-[#F2EFE9]"
                    >
                      <Trash2 className="h-3 w-3" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {pinnedProducts.length > 0 && (
          <div className="border-t border-[#D8C3A5]/15 bg-[#0F0F11] px-6 py-4">
            <div className="mb-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onCopyShareLink}
                className="flex items-center justify-center gap-1.5 border border-[#D8C3A5]/30 py-2 font-sans text-[9px] uppercase tracking-[0.18em] text-[#F2EFE9] transition-colors hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
              >
                <Link2 className="h-3.5 w-3.5" strokeWidth={1.4} />
                Share Link
              </button>
              <button
                type="button"
                onClick={onPrintBoard}
                className="flex items-center justify-center gap-1.5 border border-[#D8C3A5]/30 py-2 font-sans text-[9px] uppercase tracking-[0.18em] text-[#F2EFE9] transition-colors hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
              >
                <Printer className="h-3.5 w-3.5" strokeWidth={1.4} />
                Print Sheet
              </button>
            </div>

            <div className="flex items-center justify-between gap-3">
              {confirmClear ? (
                <div className="flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.2em]">
                  <button
                    type="button"
                    onClick={() => {
                      onClearAll();
                      setConfirmClear(false);
                    }}
                    className="text-[#D8C3A5] hover:text-[#F2EFE9]"
                  >
                    Confirm Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="text-[#9E988E] hover:text-[#F2EFE9]"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#9E988E] hover:text-[#F2EFE9]"
                >
                  Clear Board
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  pinnedProducts.forEach((p) => onMoveToBag(p));
                }}
                className="border border-[#D8C3A5] bg-[#D8C3A5] px-5 py-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#0F0F11] hover:bg-[#F2EFE9] hover:border-[#F2EFE9]"
              >
                Add All to Bag
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
