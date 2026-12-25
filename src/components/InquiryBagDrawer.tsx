import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CatalogProduct } from '../types/catalog';
import {
  BOHO_DISPLAY_PHONE,
  buildInquirySummary,
  formatBDT,
  getUnitPrice,
  getWhatsAppHref,
  isUponInquiry,
} from '../utils/catalog';
import { ProductImage } from './ProductImage';

interface InquiryBagDrawerProps {
  isOpen: boolean;
  items: { product: CatalogProduct; quantity: number }[];
  onClose: () => void;
  onUpdateQty: (productId: number, delta: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearBag: () => void;
  onOpenProduct: (product: CatalogProduct, list: CatalogProduct[]) => void;
  onPrintBag: () => void;
  onNotify: (msg: string) => void;
}

export function InquiryBagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
  onOpenProduct,
  onPrintBag,
  onNotify,
}: InquiryBagDrawerProps) {
  const [copied, setCopied] = useState(false);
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

  const summary = useMemo(() => buildInquirySummary(items), [items]);
  const whatsappHref = useMemo(() => getWhatsAppHref(summary.text), [summary.text]);
  const bagProducts = useMemo(() => items.map((i) => i.product), [items]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary.text);
      setCopied(true);
      onNotify('Inquiry summary copied');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summary.text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      onNotify('Inquiry summary copied');
      setTimeout(() => setCopied(false), 2200);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Inquiry Bag"
    >
      <div
        className="absolute inset-0 bg-[#0F0F11]/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <aside className="animate-slide-right relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#D8C3A5]/20 bg-[#161513]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D8C3A5]/15 px-6 py-5">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]">
              Inquiry Bag
            </p>
            <p className="mt-0.5 font-sans text-[11px] font-light text-[#9E988E] tabular-nums">
              {items.reduce((acc, i) => acc + i.quantity, 0)} selected{' '}
              {items.reduce((acc, i) => acc + i.quantity, 0) === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry bag"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8C3A5]/25 text-[#F2EFE9] hover:border-[#D8C3A5] hover:text-[#D8C3A5]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D8C3A5]/25 text-[#D8C3A5]/70">
                <ShoppingBag className="h-5 w-5" strokeWidth={1.3} />
              </div>
              <p className="mt-5 font-serif text-2xl italic text-[#F2EFE9]">
                Your inquiry bag is empty.
              </p>
              <p className="mt-2 max-w-xs font-sans text-[12px] font-light leading-relaxed text-[#9E988E]">
                Add pieces across Earthenware, ORAH Lamps, or RAYAA Pendants to prepare
                a curated WhatsApp or clipboard inquiry for our studio.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#D8C3A5]/12">
              {items.map(({ product, quantity }) => {
                const inquiryOnly = isUponInquiry(product);
                const unitPrice = getUnitPrice(product);
                return (
                  <li key={product.id} className="flex gap-4 py-5 first:pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onOpenProduct(product, bagProducts);
                        onClose();
                      }}
                      className="h-24 w-20 shrink-0 overflow-hidden border border-[#D8C3A5]/15"
                    >
                      <ProductImage
                        src={product.media.image_url}
                        alt={product.title}
                        skuCode={product.sku_code}
                        vignette="none"
                        className="h-full w-full"
                      />
                    </button>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-sans text-[9px] uppercase tracking-[0.2em] text-[#D8C3A5]">
                            {product.collection} · {product.sku_code}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              onOpenProduct(product, bagProducts);
                              onClose();
                            }}
                            className="mt-0.5 block truncate text-left font-serif text-xl font-light text-[#F2EFE9] hover:text-[#D8C3A5]"
                          >
                            {product.title}
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.title}`}
                          className="shrink-0 p-1 text-[#9E988E] hover:text-[#F2EFE9]"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.4} />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center border border-[#D8C3A5]/25">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label={`Decrease quantity of ${product.title}`}
                            className="flex h-7 w-7 items-center justify-center text-[#F2EFE9]/80 hover:text-[#D8C3A5]"
                          >
                            <Minus className="h-3 w-3" strokeWidth={1.5} />
                          </button>
                          <span className="w-7 text-center font-sans text-[11px] tabular-nums text-[#F2EFE9]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label={`Increase quantity of ${product.title}`}
                            className="flex h-7 w-7 items-center justify-center text-[#F2EFE9]/80 hover:text-[#D8C3A5]"
                          >
                            <Plus className="h-3 w-3" strokeWidth={1.5} />
                          </button>
                        </div>

                        <p
                          className={`text-right tabular-nums ${
                            inquiryOnly
                              ? 'font-serif italic text-[14px] text-[#D8C3A5]'
                              : 'font-sans text-[12px] font-medium text-[#F2EFE9]'
                          }`}
                        >
                          {inquiryOnly
                            ? 'Upon Inquiry'
                            : formatBDT((unitPrice ?? 0) * quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Summary & Actions Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#D8C3A5]/20 bg-[#0F0F11] px-6 py-5">
            <div className="space-y-2 border-b border-[#D8C3A5]/12 pb-4">
              {summary.pricedCount > 0 && (
                <div className="flex items-baseline justify-between">
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                    Estimated Subtotal ({summary.pricedCount})
                  </span>
                  <span className="font-sans text-lg font-medium tracking-[0.06em] text-[#F2EFE9] tabular-nums">
                    {formatBDT(summary.subtotal)}
                  </span>
                </div>
              )}

              {summary.inquiryCount > 0 && (
                <p className="font-serif text-[14px] italic leading-snug text-[#D8C3A5]">
                  + {summary.inquiryCount}{' '}
                  {summary.inquiryCount === 1 ? 'piece' : 'pieces'} marked “Upon Inquiry”
                  (pricing confirmed by our studio).
                </p>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2.5 border border-[#D8C3A5] bg-[#D8C3A5] px-5 py-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#0F0F11] transition-colors hover:bg-[#F2EFE9] hover:border-[#F2EFE9]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                Send Inquiry on WhatsApp
              </a>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex w-full items-center justify-center gap-1.5 border border-[#D8C3A5]/30 bg-transparent px-3 py-3 font-sans text-[9.5px] uppercase tracking-[0.18em] text-[#F2EFE9] transition-colors hover:border-[#D8C3A5] hover:text-[#D8C3A5] whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D8C3A5]" strokeWidth={1.8} />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Copy Summary
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onPrintBag}
                  className="flex w-full items-center justify-center gap-1.5 border border-[#D8C3A5]/30 bg-transparent px-3 py-3 font-sans text-[9.5px] uppercase tracking-[0.18em] text-[#F2EFE9] transition-colors hover:border-[#D8C3A5] hover:text-[#D8C3A5] whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Print Sheet
                </button>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 text-[9px] uppercase tracking-[0.18em] text-[#9E988E]">
              <span className="tabular-nums truncate">Concierge: {BOHO_DISPLAY_PHONE}</span>
              {confirmClear ? (
                <div className="flex shrink-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClearBag();
                      setConfirmClear(false);
                    }}
                    className="text-[#D8C3A5] hover:text-[#F2EFE9]"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="hover:text-[#F2EFE9]"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="shrink-0 hover:text-[#F2EFE9]"
                >
                  Clear Bag
                </button>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
