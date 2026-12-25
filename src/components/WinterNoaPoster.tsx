import type { ChapterId } from '../types/catalog';
import { BohoLogo } from './BohoLogo';

interface WinterNoaPosterProps {
  onOpenEonCollection: () => void;
  onScrollToChapter: (chapter: ChapterId) => void;
  onOpenJournal: () => void;
}

const EON_TRIO_IMAGE =
  '/assets/aistudio/EON__Sculptural_Earthenware_Collection__1__a2f2a0e6.png';

const NAV_CHAPTERS: { id: ChapterId; num: string; label: string }[] = [
  { id: 'earthenware', num: '01', label: 'Earthenware' },
  { id: 'orah', num: '02', label: 'ORAH' },
  { id: 'rayaa', num: '03', label: 'RAYAA' },
];

export function WinterNoaPoster({
  onOpenEonCollection,
  onScrollToChapter,
  onOpenJournal,
}: WinterNoaPosterProps) {
  return (
    <section
      aria-label="boho Winter Lookbook Cover featuring EON sculptural vessels"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#080809] px-5 pt-20 pb-8 text-white sm:px-8 sm:pt-24 sm:pb-10 lg:px-14"
    >
      <h1 className="sr-only">
        boho™ Winter Lookbook — Handcrafted warmth for modern aesthetic spaces
      </h1>

      {/* Subtle top-left editorial scroll trigger & top-right edition stamp */}
      <div className="relative z-20 flex items-start justify-between">
        <button
          type="button"
          onClick={() => onScrollToChapter('earthenware')}
          aria-label="Scroll to chapters"
          title="Scroll to chapters"
          className="group flex flex-col gap-[5px] py-2 pr-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/70"
        >
          <span className="block h-[1px] w-5 bg-white/70 transition-all duration-300 group-hover:w-6 group-hover:bg-white" />
          <span className="block h-[1px] w-3.5 bg-white/55 transition-all duration-300 group-hover:w-5 group-hover:bg-white" />
          <span className="block h-[1px] w-2 bg-white/40 transition-all duration-300 group-hover:w-4 group-hover:bg-white" />
        </button>

        {/* Top-center vertical tick + Issue 03 marker */}
        <div
          className="hidden flex-col items-center gap-2 sm:flex"
          aria-hidden="true"
        >
          <span className="block h-5 w-px bg-white/75" />
          <span className="font-sans text-[10px] font-medium tracking-[0.26em] text-white/90 tabular-nums">
            03
          </span>
        </div>

        {/* Top-right edition coordinates */}
        <div className="flex flex-col items-end font-sans text-[9px] font-light tracking-[0.22em] text-white/75 tabular-nums">
          <span>26</span>
          <span className="mt-0.5 text-white/50">WN</span>
        </div>
      </div>

      {/* Centered Monochrome EON Trio Stage — precisely cropped to exclude all baked poster text */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div
          className="relative aspect-[3/4] h-[64svh] min-h-[390px] max-h-[670px] overflow-hidden sm:h-[72svh] lg:h-[78svh]"
        >
          {/*
            Source poster is 1086x1448 (3:4). Clean vessel trio occupies:
            x: 24%..76.9% (width 52.9%), y: 33.5%..86.4% (height 52.9%).
            Scaling image to 189% preserves exact aspect ratio with zero baked text visible.
          */}
          <img
            src={EON_TRIO_IMAGE}
            alt="Three sculptural earthenware vessels from the EON Collection"
            referrerPolicy="no-referrer"
            className="absolute left-[-45.4%] top-[-63.3%] h-auto w-[189%] max-w-none select-none grayscale contrast-[1.12] brightness-[0.94]"
          />

          {/* Seamless perimeter dissolve so the crop frame & plinth vanish into #080809 */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_50%_54%_at_50%_48%,transparent_42%,rgba(8,8,9,0.62)_78%,#080809_99%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#080809] to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080809] via-[#080809]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#080809] to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#080809] to-transparent"
          />
        </div>

        {/* Top atmospheric fade under fixed header */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#080809]/90 to-transparent"
        />

        {/* Seamless lower dissolve into Band 01 (#0F0F11) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F0F11] via-[#080809]/80 to-transparent"
        />
      </div>

      {/* Center Composition: Ring, Stacked boho™ / WINTER / LOOKBOOK & Micro Coordinates */}
      <div className="relative z-10 flex flex-1 items-center justify-center py-8">
        <div className="relative flex items-center justify-center">
          {/* Thin 1px architectural concentric circle ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none h-[min(80vw,340px)] w-[min(80vw,340px)] rounded-full border border-white/[0.17] sm:h-[min(64vw,470px)] sm:w-[min(64vw,470px)] lg:h-[min(60svh,575px)] lg:w-[min(60svh,575px)]"
          />

          {/* Interactive vessel center hotspot navigating to EON Collection */}
          <button
            type="button"
            onClick={onOpenEonCollection}
            aria-label="Explore the EON Collection"
            className="absolute inset-[12%] rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
          />

          {/* Centered 3-Line Stack: boho™ / WINTER / LOOKBOOK + Tagline */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 flex w-[min(90vw,360px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center sm:w-[min(78vw,560px)] lg:w-[min(62vw,680px)]">
            {/* Whisper-soft dark wash directly behind type for effortless white contrast over pale left vessel */}
            <div
              aria-hidden="true"
              className="absolute -inset-x-6 -inset-y-8 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(8,8,9,0.58)_0%,rgba(8,8,9,0.28)_55%,transparent_80%)] sm:-inset-x-12 sm:-inset-y-10"
            />

            {/* Line 1: official light rounded boho™ logo (subtle refined scale) */}
            <BohoLogo className="animate-fade-soft h-[28px] w-auto opacity-95 drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] sm:h-[34px] lg:h-[40px]" />

            {/* Line 2: stark geometric stencil SVG WINTER */}
            <svg
              viewBox="0 0 658 92"
              role="img"
              aria-label="WINTER"
              className="animate-fade-soft mt-2.5 h-auto w-[92%] drop-shadow-[0_6px_26px_rgba(0,0,0,0.82)] sm:mt-3.5 sm:w-[90%]"
            >
              {/* W */}
              <path
                fill="#FFFFFF"
                d="M0,10 L11,10 L29,82 L18,82 Z M24,82 L35,82 L53,22 L43,22 Z M59,22 L69,22 L87,82 L76,82 Z M82,82 L93,82 L111,10 L100,10 Z"
              />
              {/* I */}
              <rect x="148" y="10" width="11" height="72" fill="#FFFFFF" />
              {/* N (detached diagonal slash) */}
              <rect x="196" y="10" width="11" height="72" fill="#FFFFFF" />
              <path fill="#FFFFFF" d="M215,10 L227,10 L269,82 L257,82 Z" />
              <rect x="277" y="10" width="11" height="72" fill="#FFFFFF" />
              {/* T (detached vertical stem) */}
              <rect x="324" y="10" width="90" height="11" fill="#FFFFFF" />
              <rect x="363.5" y="29" width="11" height="53" fill="#FFFFFF" />
              {/* E (detached horizontal bars) */}
              <rect x="450" y="10" width="11" height="72" fill="#FFFFFF" />
              <rect x="469" y="10" width="63" height="11" fill="#FFFFFF" />
              <rect x="469" y="40.5" width="52" height="11" fill="#FFFFFF" />
              <rect x="469" y="71" width="63" height="11" fill="#FFFFFF" />
              {/* R (open geometric bowl + detached leg) */}
              <rect x="568" y="10" width="11" height="72" fill="#FFFFFF" />
              <path
                fill="#FFFFFF"
                d="M587,10 L628,10 A23,23 0 0 1 651,33 A23,23 0 0 1 628,56 L587,56 L587,45 L627,45 A12,12 0 0 0 639,33 A12,12 0 0 0 627,21 L587,21 Z"
              />
              <path fill="#FFFFFF" d="M621,58 L634,58 L658,82 L643,82 Z" />
            </svg>

            {/* Line 3: wide-tracked uppercase LOOKBOOK */}
            <span className="animate-fade-soft mt-2.5 pl-[0.38em] font-sans text-[1rem] font-semibold uppercase leading-none tracking-[0.42em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] sm:mt-3.5 sm:text-[1.45rem] lg:text-[1.7rem]">
              LOOKBOOK
            </span>

            {/* Calm tagline focused on modern earthy aesthetic spaces */}
            <p className="mt-4 max-w-[320px] font-sans text-[10px] font-light uppercase leading-relaxed tracking-[0.18em] text-white/85 drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)] sm:mt-5 sm:max-w-[440px] sm:text-[11px] sm:tracking-[0.2em]">
              Handcrafted warmth for modern aesthetic spaces
            </p>
          </div>

          {/* Left coordinate mark outside ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[22%] top-[56%] hidden items-center gap-4 md:flex lg:-left-[40%]"
          >
            <div className="flex flex-col items-start gap-2.5">
              <span className="h-[3px] w-[3px] rounded-full bg-white/80" />
              <div className="flex items-center gap-4 font-sans text-[10px] tracking-[0.2em] text-white/80 tabular-nums whitespace-nowrap">
                <span>01</span>
                <span className="text-white/55">00-03</span>
              </div>
            </div>
          </div>

          {/* Upper-right micro accent point */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[24%] top-[28%] hidden h-[3px] w-[3px] rounded-full bg-white/80 md:block lg:-right-[38%]"
          />

          {/* Offset clickable underlined EON label linking directly to EON Collection */}
          <button
            type="button"
            onClick={onOpenEonCollection}
            className="group absolute -bottom-11 right-0 z-20 flex flex-col items-start gap-1.5 py-2 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/70 sm:bottom-[14%] sm:-right-[18%] lg:-right-[26%]"
          >
            <span className="font-sans text-[13px] font-medium tracking-[0.26em] text-white transition-opacity duration-200 group-hover:opacity-100 sm:text-[14px]">
              EON
            </span>
            <span className="block h-px w-12 bg-white/65 transition-all duration-300 group-hover:w-20 group-hover:bg-white" />
            <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-white/50 transition-colors duration-200 group-hover:text-white/90 whitespace-nowrap">
              Explore Series
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Micro-Navigation Strip */}
      <div className="relative z-20 flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.06] pt-5">
        <nav
          aria-label="Cover chapter anchors"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-7"
        >
          {NAV_CHAPTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onScrollToChapter(item.id)}
              className="group relative py-1 font-sans text-[9.5px] uppercase tracking-[0.24em] text-white/45 transition-colors duration-200 hover:text-white focus-visible:text-white focus-visible:outline-none whitespace-nowrap shrink-0 sm:text-[10px]"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-white/70 transition-transform duration-200 origin-left group-hover:scale-x-100"
              />
            </button>
          ))}

          <button
            type="button"
            onClick={onOpenJournal}
            className="group relative py-1 font-sans text-[9.5px] uppercase tracking-[0.24em] text-white/90 transition-colors duration-200 hover:text-white focus-visible:outline-none whitespace-nowrap shrink-0 sm:text-[10px]"
          >
            Journal
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px w-full bg-white/65 transition-colors duration-200 group-hover:bg-white"
            />
          </button>
        </nav>

        {/* Bottom-right numeric index (smooth-scrolls to 01 / 02 / 03 bands) */}
        <div className="flex items-center gap-4 font-sans text-[10px] tracking-[0.2em] tabular-nums">
          {NAV_CHAPTERS.map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => onScrollToChapter(item.id)}
              aria-label={`Jump to chapter ${item.num}: ${item.label}`}
              className="py-1 text-white/65 transition-colors duration-200 hover:text-white focus-visible:text-white focus-visible:outline-none"
            >
              {item.num}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
