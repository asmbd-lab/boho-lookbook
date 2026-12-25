import { useMemo, useState } from 'react';
import { Plus, Sun } from 'lucide-react';
import type { CatalogProduct } from '../types/catalog';
import {
  formatBDT,
  formatHeightInches,
  getUnitPrice,
  isUponInquiry,
  parseHeightInches,
} from '../utils/catalog';
import { ProductImage } from './ProductImage';

interface OrahLightPlannerProps {
  products: CatalogProduct[];
  onOpenProduct: (product: CatalogProduct, list: CatalogProduct[]) => void;
  onAddToBag: (product: CatalogProduct) => void;
}

type KelvinOption = 2200 | 2700 | 3000;
type ZoneOption = 'bedside' | 'console' | 'floor';

const KELVIN_META: Record<
  KelvinOption,
  { label: string; tag: string; mood: string; lumens: string; glowColor: string; tintOverlay: string }
> = {
  2200: {
    label: '2200K',
    tag: 'Candlelight',
    mood: 'Deep amber glow suited for winding down beside the bed or late evening tea.',
    lumens: '250–380 lm warm filament',
    glowColor: 'rgba(255, 168, 76, 0.42)',
    tintOverlay: 'rgba(220, 125, 38, 0.22)',
  },
  2700: {
    label: '2700K',
    tag: 'Recommended',
    mood: 'True-to-earth warmth that brings out clay, ash patina, and woven natural fibres without glare.',
    lumens: '400–600 lm warm LED',
    glowColor: 'rgba(242, 198, 128, 0.36)',
    tintOverlay: 'rgba(216, 178, 118, 0.14)',
  },
  3000: {
    label: '3000K',
    tag: 'Soft Gallery',
    mood: 'Crisper neutral warmth ideal for reading corners, sideboards, and pale plaster walls.',
    lumens: '500–700 lm diffused LED',
    glowColor: 'rgba(250, 238, 210, 0.30)',
    tintOverlay: 'rgba(242, 235, 220, 0.08)',
  },
};

const ZONE_META: Record<
  ZoneOption,
  { label: string; range: string; tip: string; filter: (h: number) => boolean }
> = {
  bedside: {
    label: 'Bedside & Low Table',
    range: '18–26 in',
    tip: 'Positions the shade rim near seated eye line so bulbs never glare when resting.',
    filter: (h) => h <= 27,
  },
  console: {
    label: 'Console & Sideboard',
    range: '27–34 in',
    tip: 'Pull the base 8–14 inches from plaster walls so woven vertical striations cast soft shadows.',
    filter: (h) => h > 26 && h <= 34,
  },
  floor: {
    label: 'Floor & Corner Anchor',
    range: '35+ in',
    tip: 'Tall sculptural amphora bases anchor sofa corners and balance low lounge seating.',
    filter: (h) => h >= 35,
  },
};

export function OrahLightPlanner({
  products,
  onOpenProduct,
  onAddToBag,
}: OrahLightPlannerProps) {
  const [kelvin, setKelvin] = useState<KelvinOption>(2700);
  const [zone, setZone] = useState<ZoneOption>('console');

  const matchingLamps = useMemo(() => {
    const matched = products.filter((p) => {
      const h = parseHeightInches(p);
      return h !== null && ZONE_META[zone].filter(h);
    });
    return matched.length > 0 ? matched : products.slice(0, 4);
  }, [products, zone]);

  const [previewId, setPreviewId] = useState<number>(matchingLamps[0]?.id ?? products[0]?.id);
  const previewProduct =
    matchingLamps.find((p) => p.id === previewId) ?? matchingLamps[0] ?? products[0];

  const kMeta = KELVIN_META[kelvin];
  const zMeta = ZONE_META[zone];

  return (
    <section className="border-t border-[#D8C3A5]/15 bg-[#161513] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D8C3A5]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]">
              Interactive Warmth & Scale Studio
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-[#F2EFE9] sm:text-4xl">
              Preview <span className="italic text-[#D8C3A5]">Evening Atmosphere</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-[12px] font-light leading-relaxed text-[#9E988E]">
            Toggle bulb color temperature and placement surface to see how warm diffused
            light interacts with real ORAH terracotta proportions.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Live Kelvin Halo Preview */}
          <div className="relative flex flex-col justify-between overflow-hidden border border-[#D8C3A5]/20 bg-[#0F0F11] p-6 lg:col-span-6">
            <div className="relative mx-auto aspect-[4/4] w-full max-w-[460px] overflow-hidden border border-[#D8C3A5]/15 bg-[#0F0F11]">
              {previewProduct && (
                <ProductImage
                  key={previewProduct.id}
                  src={previewProduct.media.image_url}
                  alt={previewProduct.title}
                  skuCode={previewProduct.sku_code}
                  vignette="none"
                  className="h-full w-full"
                />
              )}

              {/* Live Kelvin Tint & Halo Simulation */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 34%, ${kMeta.glowColor} 0%, ${kMeta.tintOverlay} 44%, rgba(15,15,17,0.72) 100%)`,
                  mixBlendMode: 'screen',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F11]/85 via-transparent to-[#0F0F11]/25"
              />

              {/* Subtle readout footer inside frame */}
              {previewProduct && (
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#D8C3A5] tabular-nums">
                      {kMeta.label} · {formatHeightInches(previewProduct)}
                    </p>
                    <p className="mt-1 font-serif text-2xl font-light text-[#F2EFE9]">
                      {previewProduct.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(previewProduct, matchingLamps)}
                    className="shrink-0 font-sans text-[10px] uppercase tracking-[0.2em] text-[#D8C3A5] hover:text-[#F2EFE9]"
                  >
                    Inspect →
                  </button>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D8C3A5]/15 pt-4">
              <div className="flex items-center gap-2 text-[#D8C3A5]">
                <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] tabular-nums">
                  {kMeta.lumens}
                </span>
              </div>
              <span className="font-serif text-sm italic text-[#9E988E]">
                Simulated glow preview
              </span>
            </div>
          </div>

          {/* Right: Controls & Real Matching ORAH Lamps */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            {/* Kelvin Switcher */}
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]">
                1. Bulb Color Temperature
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {([2200, 2700, 3000] as KelvinOption[]).map((k) => {
                  const active = kelvin === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setKelvin(k)}
                      className={`border px-3 py-3 text-left transition-colors ${
                        active
                          ? 'border-[#D8C3A5] bg-[#181512] text-[#F2EFE9]'
                          : 'border-[#D8C3A5]/15 bg-[#0F0F11] text-[#9E988E] hover:border-[#D8C3A5]/45 hover:text-[#F2EFE9]'
                      }`}
                    >
                      <span className="block font-sans text-xs font-medium tracking-[0.12em] tabular-nums">
                        {KELVIN_META[k].label}
                      </span>
                      <span className="mt-0.5 block font-sans text-[9px] uppercase tracking-[0.18em] text-[#D8C3A5]/85">
                        {KELVIN_META[k].tag}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 font-sans text-[12px] font-light leading-relaxed text-[#9E988E]">
                {kMeta.mood}
              </p>
            </div>

            {/* Placement Surface Selector */}
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]">
                2. Placement Context
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {(['bedside', 'console', 'floor'] as ZoneOption[]).map((z) => {
                  const active = zone === z;
                  return (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZone(z)}
                      className={`border px-3.5 py-3 text-left transition-colors ${
                        active
                          ? 'border-[#D8C3A5] bg-[#181512] text-[#F2EFE9]'
                          : 'border-[#D8C3A5]/15 bg-[#0F0F11] text-[#9E988E] hover:border-[#D8C3A5]/45 hover:text-[#F2EFE9]'
                      }`}
                    >
                      <span className="block font-serif text-lg font-light">
                        {ZONE_META[z].label}
                      </span>
                      <span className="mt-0.5 block font-sans text-[9px] uppercase tracking-[0.18em] text-[#D8C3A5]/85 tabular-nums">
                        Target: {ZONE_META[z].range}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 font-sans text-[12px] font-light leading-relaxed text-[#9E988E]">
                {zMeta.tip}
              </p>
            </div>

            {/* Matching Real ORAH Pieces */}
            <div className="border-t border-[#D8C3A5]/15 pt-6">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5]">
                  Matching ORAH Editions
                </p>
                <span className="font-sans text-[10px] text-[#9E988E] tabular-nums">
                  {matchingLamps.length} fits
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {matchingLamps.slice(0, 4).map((lamp) => {
                  const selected = lamp.id === previewProduct?.id;
                  return (
                    <div
                      key={lamp.id}
                      className={`flex items-center gap-3 border p-2.5 transition-colors ${
                        selected
                          ? 'border-[#D8C3A5] bg-[#181512]'
                          : 'border-[#D8C3A5]/15 bg-[#0F0F11] hover:border-[#D8C3A5]/40'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setPreviewId(lamp.id)}
                        className="h-14 w-14 shrink-0 overflow-hidden border border-[#D8C3A5]/15"
                      >
                        <ProductImage
                          src={lamp.media.image_url}
                          alt={lamp.title}
                          skuCode={lamp.sku_code}
                          vignette="none"
                          className="h-full w-full"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setPreviewId(lamp.id)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="truncate font-serif text-lg font-light text-[#F2EFE9]">
                          {lamp.title}
                        </p>
                        <p className="font-sans text-[9px] text-[#9E988E] tabular-nums">
                          {formatHeightInches(lamp)} ·{' '}
                          {isUponInquiry(lamp)
                            ? 'Upon Inquiry'
                            : formatBDT(getUnitPrice(lamp))}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onAddToBag(lamp)}
                        aria-label={`Add ${lamp.title} to bag`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8C3A5]/30 text-[#D8C3A5] hover:border-[#D8C3A5] hover:bg-[#D8C3A5] hover:text-[#0F0F11]"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
