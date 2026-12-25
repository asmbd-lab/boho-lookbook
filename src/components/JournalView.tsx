import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { JOURNAL_ESSAYS } from '../data/editorial';
import type { CatalogProduct, ChapterId } from '../types/catalog';
import { ProductImage } from './ProductImage';

interface JournalViewProps {
  productMap: Map<number, CatalogProduct>;
  onEnterChapter: (chapter: ChapterId) => void;
}

export function JournalView({ productMap, onEnterChapter }: JournalViewProps) {
  const [activeEssayId, setActiveEssayId] = useState<string>(JOURNAL_ESSAYS[0].id);
  const essay = JOURNAL_ESSAYS.find((e) => e.id === activeEssayId) ?? JOURNAL_ESSAYS[0];
  const coverProduct = productMap.get(essay.coverProductId);

  return (
    <div className="min-h-screen bg-[#0F0F11] pt-24 pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Journal Header */}
        <header className="border-b border-[#D8C3A5]/15 pb-12">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#D8C3A5]/60" aria-hidden="true" />
            <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#D8C3A5]">
              BOHO Editorial Journal · Issue 03
            </span>
          </div>
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.5vw,5rem)] font-light leading-[1.02] text-[#F2EFE9]">
            Notes on Clay, <span className="italic text-[#D8C3A5]">Light & Space</span>
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-[13px] font-light leading-[1.85] text-[#9E988E]">
            Field notes on living with unglazed terracotta, designing evening calm with
            2700K diffused light, and specifying architectural drop heights for natural
            fibre pendants.
          </p>

          {/* Essay Switcher Tabs */}
          <div className="no-scrollbar mt-10 flex gap-3 overflow-x-auto pb-1">
            {JOURNAL_ESSAYS.map((item) => {
              const active = item.id === essay.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveEssayId(item.id)}
                  className={`shrink-0 border px-5 py-3 text-left transition-colors ${
                    active
                      ? 'border-[#D8C3A5] bg-[#181512] text-[#F2EFE9]'
                      : 'border-[#D8C3A5]/15 bg-transparent text-[#9E988E] hover:border-[#D8C3A5]/45 hover:text-[#F2EFE9]'
                  }`}
                >
                  <p className="font-sans text-[9px] uppercase tracking-[0.24em] text-[#D8C3A5]">
                    {item.issueNumber} · {item.readTime}
                  </p>
                  <p className="mt-1 font-serif text-lg font-light whitespace-nowrap">
                    {item.category}
                  </p>
                </button>
              );
            })}
          </div>
        </header>

        {/* Active Essay Reading Spread */}
        <article key={essay.id} className="animate-fade-soft mt-14 grid gap-12 lg:grid-cols-12">
          {/* Left Sticky Plate Visual */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              {coverProduct && (
                <div className="overflow-hidden border border-[#D8C3A5]/20 bg-[#161513]">
                  <div className="aspect-[4/5] w-full">
                    <ProductImage
                      src={coverProduct.media.image_url}
                      alt={coverProduct.title}
                      skuCode={coverProduct.sku_code}
                      eager
                      vignette="subtle"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-[#D8C3A5]/15 px-5 py-3.5">
                    <span className="font-serif text-base italic text-[#D8C3A5]">
                      Plate: {coverProduct.title}
                    </span>
                    <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#9E988E] tabular-nums">
                      {coverProduct.collection}
                    </span>
                  </div>
                </div>
              )}

              <blockquote className="mt-8 border-l border-[#D8C3A5]/45 pl-5 font-serif text-2xl italic leading-snug text-[#D8C3A5]/90">
                “{essay.pullQuote}”
              </blockquote>
            </div>
          </div>

          {/* Right Essay Body */}
          <div className="lg:col-span-7 lg:pl-6">
            <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]">
              {essay.issueNumber} · {essay.category} · {essay.readTime}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.1] text-[#F2EFE9]">
              {essay.title}
            </h2>
            <p className="mt-4 font-serif text-xl italic leading-relaxed text-[#9E988E]">
              {essay.subtitle}
            </p>

            <div className="mt-8 h-px w-14 bg-[#D8C3A5]/40" aria-hidden="true" />

            <div className="mt-8 space-y-10">
              {essay.sections.map((section) => (
                <section key={section.heading}>
                  <h3 className="font-serif text-2xl font-light text-[#F2EFE9]">
                    {section.heading}
                  </h3>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className="font-sans text-[13.5px] font-light leading-[1.95] text-[#F2EFE9]/80"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Specification Reference Table */}
            {essay.specTable && (
              <div className="mt-12 border border-[#D8C3A5]/20 bg-[#161513] p-6 sm:p-8">
                <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]">
                  {essay.specTable.caption}
                </p>
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[460px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#D8C3A5]/20">
                        {essay.specTable.headers.map((h) => (
                          <th
                            key={h}
                            className="pb-3 pr-4 font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-[#9E988E]"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D8C3A5]/10">
                      {essay.specTable.rows.map((row, idx) => (
                        <tr key={idx}>
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`py-3.5 pr-4 font-sans text-[12px] font-light leading-relaxed ${
                                ci === 0 ? 'text-[#F2EFE9] font-normal' : 'text-[#9E988E]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Direct CTA to Linked Chapter */}
            <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D8C3A5]/15 pt-8 sm:flex-row sm:items-center">
              <div>
                <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#9E988E]">
                  Explore Referenced Collection
                </p>
                <p className="mt-1 font-serif text-2xl font-light text-[#F2EFE9]">
                  {essay.linkedChapter === 'earthenware'
                    ? 'Chapter 01 · Earthenware & Pottery'
                    : essay.linkedChapter === 'orah'
                    ? 'Chapter 02 · ORAH Terracotta Lamps'
                    : 'Chapter 03 · RAYAA Ceiling Pendant Lights'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onEnterChapter(essay.linkedChapter)}
                className="group inline-flex items-center gap-3 border border-[#D8C3A5] bg-[#D8C3A5] px-6 py-3 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#0F0F11] transition-colors hover:bg-[#F2EFE9] hover:border-[#F2EFE9]"
              >
                Enter Chapter
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
