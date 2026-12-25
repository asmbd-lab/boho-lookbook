import type { CatalogProduct } from '../types/catalog';
import {
  BOHO_DISPLAY_PHONE,
  BOHO_EMAIL,
  BOHO_STORE_URL,
  buildInquirySummary,
  cleanDescriptionForDisplay,
  extractMaterialHint,
  formatBDT,
  getUnitPrice,
  isUponInquiry,
  normalizeDimensions,
} from '../utils/catalog';

export type PrintTarget =
  | { type: 'moodboard'; items: CatalogProduct[] }
  | { type: 'bag'; items: { product: CatalogProduct; quantity: number }[] }
  | { type: 'spotlight'; product: CatalogProduct };

interface PrintSpecSheetProps {
  target: PrintTarget | null;
}

export function PrintSpecSheet({ target }: PrintSpecSheetProps) {
  if (!target) return null;

  const today = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const bagSummary = target.type === 'bag' ? buildInquirySummary(target.items) : null;

  return (
    <div className="print-only mx-auto max-w-[780px] bg-white px-2 py-4 text-[#1C1917]">
      {/* Archival Masthead */}
      <header className="flex items-end justify-between border-b border-[#1C1917]/25 pb-5">
        <div>
          <p className="font-serif text-3xl tracking-[0.22em] text-[#1C1917]">BOHO</p>
          <p className="mt-1 font-sans text-[9px] uppercase tracking-[0.24em] text-[#57534E]">
            Issue 03 · Editorial Lookbook Spec Sheet
          </p>
        </div>
        <div className="text-right font-sans text-[9px] uppercase tracking-[0.18em] text-[#57534E]">
          <p>
            {target.type === 'moodboard'
              ? 'Curated Moodboard'
              : target.type === 'bag'
              ? 'Inquiry Schedule'
              : 'Single Edition Spec'}
          </p>
          <p className="mt-1">{today}</p>
        </div>
      </header>

      {/* Single Edition Spotlight Spec Sheet */}
      {target.type === 'spotlight' && (() => {
        const p = target.product;
        const { paragraphs } = cleanDescriptionForDisplay(p);
        const dims = normalizeDimensions(p.dimensions);
        return (
          <div className="mt-8">
            <div className="grid grid-cols-12 gap-8 items-start">
              <div className="col-span-5">
                <img
                  src={p.media.image_url}
                  alt={p.title}
                  referrerPolicy="no-referrer"
                  className="w-full border border-[#1C1917]/15 object-cover"
                />
              </div>
              <div className="col-span-7">
                <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#57534E]">
                  {p.chapter_label} · {p.collection} · {p.sku_code}
                </p>
                <h1 className="mt-2 font-serif text-4xl font-light text-[#1C1917]">
                  {p.title}
                </h1>
                {p.subtitle && (
                  <p className="mt-1 font-serif text-lg italic text-[#57534E]">
                    {p.subtitle}
                  </p>
                )}

                <p className="mt-5 border-y border-[#1C1917]/15 py-3 font-sans text-base font-medium tabular-nums">
                  {isUponInquiry(p) ? 'Upon Inquiry' : formatBDT(getUnitPrice(p))}
                  {p.is_limited_edition ? '  ·  Limited Edition' : ''}
                </p>

                <div className="mt-5 space-y-2">
                  <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#57534E]">
                    Material
                  </p>
                  <p className="font-sans text-[12px] text-[#1C1917]">
                    {extractMaterialHint(p)}
                  </p>
                </div>

                {dims.length > 0 && (
                  <div className="mt-5">
                    <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#57534E]">
                      Dimensions
                    </p>
                    <ul className="mt-1.5 space-y-1 font-sans text-[11px] tabular-nums">
                      {dims.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {paragraphs.length > 0 && (
                  <div className="mt-6 space-y-2.5">
                    <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#57534E]">
                      Editorial Notes
                    </p>
                    {paragraphs.slice(0, 3).map((para, i) => (
                      <p key={i} className="font-sans text-[11px] leading-relaxed text-[#292524]">
                        {para}
                      </p>
                    ))}
                  </div>
                )}

                {p.media.permalink && (
                  <p className="mt-6 font-sans text-[9px] text-[#57534E] break-all">
                    Store Reference: {p.media.permalink}
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Moodboard Print Sheet */}
      {target.type === 'moodboard' && (
        <div className="mt-7">
          <p className="mb-5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#57534E]">
            {target.items.length} Pinned {target.items.length === 1 ? 'Piece' : 'Pieces'}
          </p>
          <div className="grid grid-cols-2 gap-6">
            {target.items.map((p, idx) => (
              <div
                key={p.id}
                className="print-avoid-break border border-[#1C1917]/15 p-3"
              >
                <img
                  src={p.media.image_url}
                  alt={p.title}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/5] w-full object-cover"
                />
                <p className="mt-2.5 font-sans text-[8.5px] uppercase tracking-[0.18em] text-[#57534E]">
                  {String(idx + 1).padStart(2, '0')} · {p.collection} · {p.sku_code}
                </p>
                <p className="mt-0.5 font-serif text-xl text-[#1C1917]">{p.title}</p>
                <p className="mt-0.5 font-sans text-[10px] text-[#57534E]">
                  {extractMaterialHint(p)} ·{' '}
                  {isUponInquiry(p) ? 'Upon Inquiry' : formatBDT(getUnitPrice(p))}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Inquiry Bag Schedule Print Sheet */}
      {target.type === 'bag' && (
        <div className="mt-7">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#1C1917]/25 font-sans text-[9px] uppercase tracking-[0.2em] text-[#57534E]">
                <th className="pb-2 pr-3">#</th>
                <th className="pb-2 pr-3">Piece</th>
                <th className="pb-2 pr-3">SKU</th>
                <th className="pb-2 pr-3">Dimensions</th>
                <th className="pb-2 pr-3 text-right">Qty</th>
                <th className="pb-2 text-right">Line Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1917]/12">
              {target.items.map(({ product, quantity }, idx) => {
                const unit = getUnitPrice(product);
                const dims = normalizeDimensions(product.dimensions);
                return (
                  <tr key={product.id} className="print-avoid-break align-top">
                    <td className="py-3 pr-3 font-sans text-[10px] tabular-nums text-[#57534E]">
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="py-3 pr-3">
                      <div className="flex items-start gap-3">
                        <img
                          src={product.media.image_url}
                          alt={product.title}
                          referrerPolicy="no-referrer"
                          className="h-14 w-12 shrink-0 border border-[#1C1917]/15 object-cover"
                        />
                        <div>
                          <p className="font-serif text-lg leading-tight text-[#1C1917]">
                            {product.title}
                          </p>
                          <p className="font-sans text-[9px] uppercase tracking-[0.14em] text-[#57534E]">
                            {product.collection}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-3 font-sans text-[10px] tabular-nums text-[#57534E]">
                      {product.sku_code}
                    </td>
                    <td className="py-3 pr-3 font-sans text-[9.5px] leading-snug text-[#57534E] tabular-nums">
                      {dims[0] ?? 'Available upon inquiry'}
                    </td>
                    <td className="py-3 pr-3 text-right font-sans text-[10px] tabular-nums">
                      {quantity}
                    </td>
                    <td className="py-3 text-right font-sans text-[10px] font-medium tabular-nums">
                      {unit !== null ? formatBDT(unit * quantity) : 'Upon Inquiry'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {bagSummary && (
            <div className="mt-6 border-t border-[#1C1917]/25 pt-4 text-right">
              {bagSummary.pricedCount > 0 && (
                <p className="font-sans text-sm font-medium tabular-nums">
                  Estimated Subtotal ({bagSummary.pricedCount} priced{' '}
                  {bagSummary.pricedCount === 1 ? 'piece' : 'pieces'}):{' '}
                  {formatBDT(bagSummary.subtotal)}
                </p>
              )}
              {bagSummary.inquiryCount > 0 && (
                <p className="mt-1 font-serif text-sm italic text-[#57534E]">
                  + {bagSummary.inquiryCount}{' '}
                  {bagSummary.inquiryCount === 1 ? 'piece' : 'pieces'} marked “Upon Inquiry”
                  (pricing confirmed by BOHO Studio).
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Archival Contact Footer */}
      <footer className="mt-10 border-t border-[#1C1917]/20 pt-4 font-sans text-[9px] leading-relaxed text-[#57534E]">
        <div className="flex flex-wrap justify-between gap-4">
          <p>
            WhatsApp Concierge: {BOHO_DISPLAY_PHONE} · {BOHO_EMAIL} · {BOHO_STORE_URL}
          </p>
          <p>
            Dhaka: 2 Paribagh, Priyo Prangon, Shahbagh · Cox’s Bazar: Marine Drive
          </p>
        </div>
      </footer>
    </div>
  );
}
