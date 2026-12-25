import {
  ArrowRight,
  CircleDot,
  Flame,
  Hand,
  Layers,
  MoveVertical,
  Sparkles,
  Sun,
  Volume2,
  Wind,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CatalogProduct, ChapterId } from '../types/catalog';
import { ProductImage } from './ProductImage';
import { WinterNoaPoster } from './WinterNoaPoster';

interface IssueCoverProps {
  totalProducts: number;
  chapterCounts: Record<ChapterId, number>;
  heroSpotlightProducts: CatalogProduct[];
  chapterCovers: {
    id: ChapterId;
    num: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    count: number;
    product: CatalogProduct;
  }[];
  onEnterChapter: (chapter: ChapterId) => void;
  onOpenEonCollection: () => void;
  onOpenJournal: () => void;
  onOpenProduct: (product: CatalogProduct, list: CatalogProduct[]) => void;
  onAddToBag: (product: CatalogProduct) => void;
  onTogglePin: (product: CatalogProduct) => void;
  isPinned: (productId: number) => boolean;
}

interface CraftHighlight {
  icon: LucideIcon;
  label: string;
  sublabel: string;
}

const CHAPTER_SPEC: Record<
  ChapterId,
  {
    description: string;
    metaLine: string;
    ctaLabel: string;
    crafts: CraftHighlight[];
    imgPosition: string;
  }
> = {
  earthenware: {
    description:
      'Raw riverbed clay vessels honoring asymmetry, ash patina, and quiet negative space — shaped by hand for calm residential and gallery interiors.',
    metaLine: '8 Curated Series · Unglazed & Matte Terracotta',
    ctaLabel: 'Explore Earthenware',
    imgPosition: 'object-center lg:object-[55%_center]',
    crafts: [
      { icon: Layers, label: 'Raw Clay', sublabel: 'Natural Earth' },
      { icon: Flame, label: 'Kiln Fired', sublabel: 'Smoke Patina' },
      { icon: Hand, label: 'Hand Shaped', sublabel: 'Artisan Made' },
      { icon: CircleDot, label: 'Unique Form', sublabel: 'Small Batch' },
    ],
  },
  orah: {
    description:
      'Fire-aged terracotta bases crowned with woven natural fibre shades, engineered to diffuse warm evening pools and tactile wall shadow play.',
    metaLine: 'ORAH Series · Table & Floor Accent Lighting',
    ctaLabel: 'Explore ORAH Lamps',
    imgPosition: 'object-center lg:object-[58%_center]',
    crafts: [
      { icon: Sun, label: '2700K Glow', sublabel: 'Warm Diffused' },
      { icon: Wind, label: 'Woven Fibre', sublabel: 'Organic Shade' },
      { icon: Sparkles, label: 'Shadow Play', sublabel: 'Soft Evening' },
      { icon: Layers, label: 'Clay Base', sublabel: 'Terracotta' },
    ],
  },
  rayaa: {
    description:
      'Suspended sculptural shades in handwoven macramé, jute, cotton linen, and clay beads — designed to soften ceiling acoustics and dining light.',
    metaLine: 'RAYAA Series · Architectural Ceiling Pendants',
    ctaLabel: 'Explore RAYAA Pendants',
    imgPosition: 'object-center lg:object-[55%_center]',
    crafts: [
      { icon: MoveVertical, label: 'Ceiling Drop', sublabel: 'Cluster Ready' },
      { icon: Layers, label: 'Natural Jute', sublabel: 'Tactile Weave' },
      { icon: Volume2, label: 'Soft Acoustics', sublabel: 'Quiet Spaces' },
      { icon: Hand, label: 'Clay & Cord', sublabel: 'Handcrafted' },
    ],
  },
};

export function IssueCover({
  totalProducts,
  chapterCovers,
  onEnterChapter,
  onOpenEonCollection,
  onOpenJournal,
  onOpenProduct,
}: IssueCoverProps) {
  const handleScrollToBand = (chapterId: ChapterId) => {
    document
      .getElementById(`cover-band-${chapterId}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#0F0F11]">
      {/* Full-bleed stark B&W EON Trio Winter Lookbook Poster */}
      <WinterNoaPoster
        onOpenEonCollection={onOpenEonCollection}
        onScrollToChapter={handleScrollToBand}
        onOpenJournal={onOpenJournal}
      />

      {chapterCovers.map((ch, idx) => {
        const spec = CHAPTER_SPEC[ch.id];
        const isFirst = idx === 0;
        const isAlternate = idx === 1;
        const bgHex = isAlternate ? '#161513' : '#0F0F11';

        return (
          <section
            key={ch.id}
            id={`cover-band-${ch.id}`}
            style={{ backgroundColor: bgHex }}
            className="group relative flex min-h-[72svh] scroll-mt-16 items-center overflow-hidden border-t border-[#D8C3A5]/22 py-14 lg:min-h-[76svh] lg:scroll-mt-20 lg:py-16"
          >
            {/* Full-bleed clickable surface targeting the chapter */}
            <button
              type="button"
              onClick={() => onEnterChapter(ch.id)}
              aria-label={`Enter Chapter ${ch.num}: ${ch.title}`}
              className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#D8C3A5]/70"
            />

            {/* Right-edge dark-blended authentic catalog photography */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[58%] xl:w-[56%]"
              aria-hidden="true"
            >
              <ProductImage
                src={ch.product.media.image_url}
                alt={ch.product.title}
                skuCode={ch.product.sku_code}
                eager={isFirst}
                vignette="none"
                className="h-full w-full"
                imgClassName={`${spec.imgPosition} opacity-55 brightness-[0.84] contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transition-none lg:opacity-78`}
              />

              {/* Seamless left dissolve into band background (desktop) */}
              <div
                className="absolute inset-0 hidden lg:block"
                style={{
                  background: `linear-gradient(90deg, ${bgHex} 0%, ${bgHex}D9 18%, ${bgHex}4D 52%, ${bgHex}14 100%)`,
                }}
              />
              {/* Seamless top dissolve (mobile + subtle desktop) */}
              <div
                className="absolute inset-0 lg:hidden"
                style={{
                  background: `linear-gradient(180deg, ${bgHex} 0%, ${bgHex}80 42%, ${bgHex}33 100%)`,
                }}
              />
              {/* Vertical edge vignette framing */}
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, ${bgHex}C8 0%, transparent 22%, transparent 74%, ${bgHex}DC 100%)`,
                }}
              />
            </div>

            {/* Subtle left architectural content with drafting crosshair hairlines */}
            <div className="pointer-events-none relative z-20 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
              {isFirst && (
                <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 pl-0 sm:pl-9 lg:mb-8 lg:pl-12">
                  <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#D8C3A5]">
                    Issue 03
                  </span>
                  <span className="text-[#D8C3A5]/45" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-serif text-sm italic tracking-[0.04em] text-[#F2EFE9]/75">
                    Earthy Designs for a Slower Life
                  </span>
                </div>
              )}

              <div className="relative max-w-[600px] lg:max-w-[560px] xl:max-w-[620px]">
                {/* Vertical drafting hairline intersecting both horizontal rules */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-[-18px] left-[22px] top-[-14px] w-px bg-[#D8C3A5]/22 transition-colors duration-300 group-hover:bg-[#D8C3A5]/42 sm:left-[34px] lg:bottom-[-24px] lg:left-[44px] lg:top-[-18px]"
                />

                {/* Oversized cropped bold sans-serif numeral (01 / 02 / 03) */}
                <div className="overflow-hidden pl-[34px] sm:pl-[52px] lg:pl-[68px]">
                  <span
                    className="block select-none translate-y-[21%] font-sans text-[5.4rem] font-extrabold leading-[0.8] tracking-[-0.045em] text-[#F2EFE9] tabular-nums transition-transform duration-500 ease-out group-hover:translate-x-[3px] motion-reduce:transition-none sm:text-[7.4rem] lg:text-[9.6rem] xl:text-[10.8rem]"
                  >
                    {ch.num}
                  </span>
                </div>

                {/* Upper horizontal crosshair hairline slicing the numeral baseline */}
                <div
                  aria-hidden="true"
                  className="h-px w-full bg-[#D8C3A5]/24 transition-colors duration-300 group-hover:bg-[#D8C3A5]/45"
                />

                {/* Chapter title, description, and authentic metadata */}
                <div className="relative py-6 pl-[34px] sm:py-7 sm:pl-[52px] lg:py-8 lg:pl-[68px]">
                  {/* Soft warm radial aura behind glowing title */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-4 top-2 h-32 w-80 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(216,195,165,0.16),transparent_70%)] opacity-75 blur-xl transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none sm:h-36 sm:w-[26rem]"
                  />

                  <h2
                    className={`glow-title relative font-serif font-light leading-[1.06] tracking-[-0.01em] text-[#F2EFE9] text-balance ${
                      isFirst
                        ? 'text-[clamp(2.25rem,4.1vw,3.65rem)]'
                        : 'text-[clamp(2.1rem,3.6vw,3.35rem)]'
                    }`}
                  >
                    {ch.title}
                  </h2>

                  <p className="relative mt-4 max-w-[440px] font-sans text-[13px] font-light leading-[1.8] text-[#F2EFE9]/74 sm:text-[13.5px]">
                    {spec.description}
                  </p>

                  <p className="relative mt-5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#9E988E] tabular-nums">
                    <span className="glow-pieces font-medium">
                      {ch.count} In-Stock Pieces
                    </span>
                    <span className="mx-2 text-[#D8C3A5]/40" aria-hidden="true">
                      ·
                    </span>
                    <span>{spec.metaLine}</span>
                  </p>
                </div>

                {/* Lower horizontal crosshair hairline separating craft legend */}
                <div
                  aria-hidden="true"
                  className="h-px w-full bg-[#D8C3A5]/22 transition-colors duration-300 group-hover:bg-[#D8C3A5]/42"
                />

                {/* Craft icon strip + bold primary Enter Chapter CTA */}
                <div className="pt-6 pl-[34px] sm:pl-[52px] lg:pt-7 lg:pl-[68px]">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 sm:gap-x-5">
                    {spec.crafts.map((craft) => {
                      const Icon = craft.icon;
                      return (
                        <div key={craft.label} className="flex flex-col items-start gap-2">
                          <Icon
                            className="h-[18px] w-[18px] text-[#F2EFE9]/82 transition-colors duration-300 group-hover:text-[#D8C3A5]"
                            strokeWidth={1.35}
                            aria-hidden="true"
                          />
                          <div className="leading-[1.35]">
                            <p className="font-sans text-[10.5px] font-normal tracking-[0.06em] text-[#F2EFE9]/88 whitespace-nowrap">
                              {craft.label}
                            </p>
                            <p className="font-sans text-[9.5px] font-light tracking-[0.05em] text-[#9E988E] whitespace-nowrap">
                              {craft.sublabel}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Prominent, inviting chapter entry call-to-action */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-4 border border-[#D8C3A5] bg-[#D8C3A5] py-2.5 pl-6 pr-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0F0F11] shadow-[0_8px_28px_rgba(0,0,0,0.35)] transition-all duration-300 ease-out group-hover:border-[#F2EFE9] group-hover:bg-[#F2EFE9] group-hover:shadow-[0_12px_34px_rgba(216,195,165,0.22)] whitespace-nowrap sm:py-3 sm:pl-7 sm:pr-3">
                      <span>{spec.ctaLabel}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0F0F11] text-[#D8C3A5] transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:text-[#F2EFE9] motion-reduce:transition-none sm:h-9 sm:w-9">
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </span>
                    </span>

                    <span className="glow-pieces font-sans text-[11px] font-medium uppercase tracking-[0.22em] tabular-nums whitespace-nowrap">
                      {ch.count} Pieces Inside
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle featured piece credit (opens Spotlight directly) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenProduct(ch.product, [ch.product]);
              }}
              className="hidden items-center gap-2 px-3 py-1.5 font-sans text-[10px] tracking-[0.14em] text-[#9E988E] transition-colors hover:text-[#D8C3A5] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D8C3A5] lg:absolute lg:bottom-6 lg:right-8 lg:z-20 lg:inline-flex"
            >
              <span>Featured: {ch.product.title}</span>
              <span className="text-[#D8C3A5]/45" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">{ch.product.sku_code}</span>
            </button>
          </section>
        );
      })}

      {/* Slim Architectural Issue Ledger & Journal Bridge */}
      <section className="border-t border-[#D8C3A5]/22 bg-[#161513] py-10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-5 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-[10px] uppercase tracking-[0.22em] text-[#9E988E] tabular-nums">
            <span className="text-[#F2EFE9]">{totalProducts} Curated Pieces</span>
            <span className="text-[#D8C3A5]/40" aria-hidden="true">
              ·
            </span>
            <span>03 Chapters</span>
            <span className="text-[#D8C3A5]/40" aria-hidden="true">
              ·
            </span>
            <span>100% Handcrafted in Bangladesh</span>
          </div>

          <button
            type="button"
            onClick={onOpenJournal}
            className="group inline-flex shrink-0 items-center gap-2.5 border border-[#D8C3A5]/35 px-5 py-2.5 font-sans text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5] transition-colors hover:border-[#D8C3A5] hover:bg-[#D8C3A5] hover:text-[#0F0F11] whitespace-nowrap"
          >
            Read the Journal
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>
        </div>
      </section>
    </div>
  );
}
