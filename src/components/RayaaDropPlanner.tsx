import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import type { CatalogProduct } from '../types/catalog';
import {
  formatBDT,
  formatHeightInches,
  getUnitPrice,
  isUponInquiry,
  parseHeightInches,
} from '../utils/catalog';
import { ProductImage } from './ProductImage';

interface RayaaDropPlannerProps {
  products: CatalogProduct[];
  onOpenProduct: (product: CatalogProduct, list: CatalogProduct[]) => void;
  onAddToBag: (product: CatalogProduct) => void;
}

type RoomZone = 'dining' | 'island' | 'walkway' | 'double';

const ZONE_CONFIG: Record<
  RoomZone,
  {
    label: string;
    surfaceHeightIn: number;
    surfaceLabel: string;
    baseClearanceIn: number;
    note: string;
  }
> = {
  dining: {
    label: 'Dining Table',
    surfaceHeightIn: 30,
    surfaceLabel: 'Tabletop (30 in)',
    baseClearanceIn: 33,
    note: 'Keep the bottom rim 30–36 inches above the tabletop so guests maintain eye contact across warm pools of light.',
  },
  island: {
    label: 'Kitchen Island',
    surfaceHeightIn: 36,
    surfaceLabel: 'Counter (36 in)',
    baseClearanceIn: 34,
    note: 'Pair 2 or 3 smaller silhouettes spaced 10–14 inches apart for even task and evening light.',
  },
  walkway: {
    label: 'Walkway / Foyer',
    surfaceHeightIn: 0,
    surfaceLabel: 'Floor (0 in)',
    baseClearanceIn: 84,
    note: 'Maintain at least 84 inches (7 ft) of unobstructed headroom below cascading shades.',
  },
  double: {
    label: 'Stair / Corner',
    surfaceHeightIn: 0,
    surfaceLabel: 'Floor (0 in)',
    baseClearanceIn: 64,
    note: 'Stagger multi-piece pendants by 4–6 inches in vertical height to fill tall architectural voids gracefully.',
  },
};

export function RayaaDropPlanner({
  products,
  onOpenProduct,
  onAddToBag,
}: RayaaDropPlannerProps) {
  const [ceilingFt, setCeilingFt] = useState<number>(10);
  const [zone, setZone] = useState<RoomZone>('dining');
  const [surfaceWidthIn, setSurfaceWidthIn] = useState<number>(66);

  const cfg = ZONE_CONFIG[zone];
  const ceilingIn = ceilingFt * 12;

  // Add ~2 in extra clearance per foot of ceiling above 9 ft for dining/island
  const extraClearance =
    zone === 'dining' || zone === 'island' ? Math.max(0, (ceilingFt - 9) * 2) : 0;
  const clearanceFromSurface = cfg.baseClearanceIn + extraClearance;
  const bottomRimFromFloor = cfg.surfaceHeightIn + clearanceFromSurface;
  const recommendedTotalDrop = Math.max(18, ceilingIn - bottomRimFromFloor);

  // Recommend single statement vs multi-pendant cluster based on table/surface width
  const recommendedCount =
    zone === 'walkway'
      ? 1
      : zone === 'double'
      ? 3
      : surfaceWidthIn >= 72
      ? 3
      : surfaceWidthIn >= 52
      ? 2
      : 1;

  const targetShadeHeight = Math.max(8, Math.min(34, Math.round(recommendedTotalDrop * 0.58)));

  const matchedPendants = useMemo(() => {
    const scored = products
      .map((p) => {
        const h = parseHeightInches(p) ?? 20;
        const isSet = p.short_description.toLowerCase().includes('3 pieces set');
        let score = Math.abs(h - targetShadeHeight);
        if (zone === 'island' && isSet) score -= 8;
        if (zone === 'double' && (h >= 24 || isSet)) score -= 6;
        if (zone === 'walkway' && h <= 18) score -= 6;
        return { product: p, score };
      })
      .sort((a, b) => a.score - b.score);
    return scored.slice(0, 4).map((s) => s.product);
  }, [products, targetShadeHeight, zone]);

  // SVG Cross-section coordinates
  const svgH = 260;
  const svgW = 360;
  const floorY = 232;
  const topY = 28;
  const roomPx = floorY - topY;
  const pxPerIn = roomPx / ceilingIn;

  const surfaceY = floorY - cfg.surfaceHeightIn * pxPerIn;
  const rimY = Math.max(topY + 34, floorY - bottomRimFromFloor * pxPerIn);
  const cordLen = Math.max(18, (rimY - topY) * 0.45);
  const shadeTopY = topY + cordLen;
  const shadeH = Math.max(20, rimY - shadeTopY);

  return (
    <section className="border-t border-[#D8C3A5]/15 bg-[#161513] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D8C3A5]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]">
              Architectural Suspension Planner
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-[#F2EFE9] sm:text-4xl">
              Calculate <span className="italic text-[#D8C3A5]">Drop Height & Spacing</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-[12px] font-light leading-relaxed text-[#9E988E]">
            Dial in ceiling height, room zone, and table width to preview clear sightlines
            and find RAYAA silhouettes proportioned for your architecture.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Architectural SVG Elevation Diagram */}
          <div className="flex flex-col justify-between border border-[#D8C3A5]/20 bg-[#0F0F11] p-6 lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#D8C3A5]">
                Elevation Schematic
              </span>
              <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#9E988E] tabular-nums">
                {ceilingFt} ft ({ceilingIn} in) Ceiling
              </span>
            </div>

            <div className="my-4 flex items-center justify-center">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="h-auto w-full max-w-[440px]"
                role="img"
                aria-label={`Elevation diagram showing ${recommendedTotalDrop} inch pendant drop above ${cfg.label}`}
              >
                {/* Ceiling line */}
                <line x1="28" y1={topY} x2={svgW - 28} y2={topY} stroke="#D8C3A5" strokeOpacity="0.45" strokeWidth="1.2" />
                {/* Floor line */}
                <line x1="28" y1={floorY} x2={svgW - 28} y2={floorY} stroke="#9E988E" strokeOpacity="0.35" strokeWidth="1" />

                {/* Left dimension ruler (total ceiling height) */}
                <line x1="42" y1={topY} x2="42" y2={floorY} stroke="#9E988E" strokeOpacity="0.3" strokeDasharray="3 3" />
                <text x="48" y={(topY + floorY) / 2} fill="#9E988E" fontSize="9" fontFamily="Montserrat, sans-serif">
                  {ceilingIn}&quot;
                </text>

                {/* Pendant Suspension Cord(s) & Woven Shade */}
                {(recommendedCount === 1
                  ? [svgW / 2]
                  : recommendedCount === 2
                  ? [svgW / 2 - 42, svgW / 2 + 42]
                  : [svgW / 2 - 58, svgW / 2, svgW / 2 + 58]
                ).map((cx, idx) => {
                  const stagger = recommendedCount === 3 && idx === 1 ? 10 : recommendedCount === 3 && idx === 2 ? -8 : 0;
                  const sTop = Math.min(floorY - 40, shadeTopY + stagger);
                  const sBottom = Math.min(floorY - 22, rimY + stagger);
                  const sW = recommendedCount === 1 ? 60 : recommendedCount === 2 ? 38 : 30;
                  return (
                    <g key={idx}>
                      {/* Warm downward cone */}
                      <polygon
                        points={`${cx - sW / 2 + 4},${sBottom} ${cx + sW / 2 - 4},${sBottom} ${cx + sW * 1.15},${surfaceY} ${cx - sW * 1.15},${surfaceY}`}
                        fill="url(#rayaaWarmCone)"
                      />
                      <line x1={cx} y1={topY} x2={cx} y2={sTop} stroke="#D8C3A5" strokeWidth="1.2" />
                      <path
                        d={`M ${cx - sW / 4} ${sTop} Q ${cx - sW / 2} ${(sTop + sBottom) / 2} ${cx - sW / 2} ${sBottom} L ${cx + sW / 2} ${sBottom} Q ${cx + sW / 2} ${(sTop + sBottom) / 2} ${cx + sW / 4} ${sTop} Z`}
                        fill="#181512"
                        stroke="#D8C3A5"
                        strokeWidth="1.2"
                      />
                    </g>
                  );
                })}

                {/* Table or Counter silhouette */}
                {cfg.surfaceHeightIn > 0 && (
                  <g>
                    <line
                      x1={svgW / 2 - Math.min(100, surfaceWidthIn * 1.15)}
                      y1={surfaceY}
                      x2={svgW / 2 + Math.min(100, surfaceWidthIn * 1.15)}
                      y2={surfaceY}
                      stroke="#F2EFE9"
                      strokeOpacity="0.65"
                      strokeWidth="2"
                    />
                    <line
                      x1={svgW / 2 - Math.min(82, surfaceWidthIn * 0.9)}
                      y1={surfaceY}
                      x2={svgW / 2 - Math.min(82, surfaceWidthIn * 0.9)}
                      y2={floorY}
                      stroke="#F2EFE9"
                      strokeOpacity="0.3"
                      strokeWidth="1.5"
                    />
                    <line
                      x1={svgW / 2 + Math.min(82, surfaceWidthIn * 0.9)}
                      y1={surfaceY}
                      x2={svgW / 2 + Math.min(82, surfaceWidthIn * 0.9)}
                      y2={floorY}
                      stroke="#F2EFE9"
                      strokeOpacity="0.3"
                      strokeWidth="1.5"
                    />
                    <text
                      x={svgW / 2}
                      y={floorY + 14}
                      textAnchor="middle"
                      fill="#9E988E"
                      fontSize="9"
                      fontFamily="Montserrat, sans-serif"
                    >
                      {cfg.surfaceLabel} · {surfaceWidthIn}&quot; wide
                    </text>
                  </g>
                )}

                {cfg.surfaceHeightIn === 0 && (
                  <text
                    x={svgW / 2}
                    y={floorY + 14}
                    textAnchor="middle"
                    fill="#9E988E"
                    fontSize="9"
                    fontFamily="Montserrat, sans-serif"
                  >
                    Finished Floor Line
                  </text>
                )}

                {/* Right dimension callouts: drop & clearance */}
                <line x1={svgW - 58} y1={topY} x2={svgW - 58} y2={rimY} stroke="#D8C3A5" strokeOpacity="0.7" />
                <text x={svgW - 52} y={(topY + rimY) / 2 + 3} fill="#D8C3A5" fontSize="9" fontFamily="Montserrat, sans-serif">
                  {recommendedTotalDrop}&quot; drop
                </text>

                <line x1={svgW - 58} y1={rimY} x2={svgW - 58} y2={surfaceY} stroke="#F2EFE9" strokeOpacity="0.45" strokeDasharray="3 3" />
                <text x={svgW - 52} y={(rimY + surfaceY) / 2 + 3} fill="#F2EFE9" fontSize="9" fontFamily="Montserrat, sans-serif">
                  {clearanceFromSurface}&quot; clear
                </text>

                <defs>
                  <linearGradient id="rayaaWarmCone" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D8C3A5" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#D8C3A5" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Calculated Summary Ledger */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#D8C3A5]/15 pt-5">
              <div>
                <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#9E988E]">
                  Target Drop
                </p>
                <p className="mt-1 font-serif text-2xl font-light text-[#D8C3A5] tabular-nums">
                  {recommendedTotalDrop} in
                </p>
              </div>
              <div>
                <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#9E988E]">
                  Clearance
                </p>
                <p className="mt-1 font-serif text-2xl font-light text-[#F2EFE9] tabular-nums">
                  {clearanceFromSurface} in
                </p>
              </div>
              <div>
                <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#9E988E]">
                  Arrangement
                </p>
                <p className="mt-1 font-serif text-2xl font-light text-[#F2EFE9] tabular-nums">
                  {recommendedCount === 1 ? 'Solo' : `${recommendedCount}-Piece`}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Sliders, Zone Selector & Matched Pendants */}
          <div className="flex flex-col justify-between gap-7 lg:col-span-6">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]">
                1. Room Zone
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(Object.keys(ZONE_CONFIG) as RoomZone[]).map((key) => {
                  const active = zone === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setZone(key)}
                      className={`border px-3 py-2.5 text-center font-sans text-[10px] uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? 'border-[#D8C3A5] bg-[#181512] text-[#D8C3A5]'
                          : 'border-[#D8C3A5]/15 bg-[#0F0F11] text-[#9E988E] hover:border-[#D8C3A5]/45 hover:text-[#F2EFE9]'
                      }`}
                    >
                      {ZONE_CONFIG[key].label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 font-sans text-[12px] font-light leading-relaxed text-[#9E988E]">
                {cfg.note}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <div className="flex items-baseline justify-between">
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#D8C3A5]">
                    Ceiling Height
                  </span>
                  <span className="font-sans text-[11px] font-medium text-[#F2EFE9] tabular-nums">
                    {ceilingFt} ft ({ceilingIn} in)
                  </span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={14}
                  step={1}
                  value={ceilingFt}
                  onChange={(e) => setCeilingFt(Number(e.target.value))}
                  className="mt-3 w-full accent-[#D8C3A5]"
                />
                <div className="mt-1 flex justify-between font-sans text-[9px] text-[#9E988E] tabular-nums">
                  <span>8 ft</span>
                  <span>14 ft</span>
                </div>
              </label>

              <label className="block">
                <div className="flex items-baseline justify-between">
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#D8C3A5]">
                    Surface / Zone Width
                  </span>
                  <span className="font-sans text-[11px] font-medium text-[#F2EFE9] tabular-nums">
                    {surfaceWidthIn} in
                  </span>
                </div>
                <input
                  type="range"
                  min={36}
                  max={96}
                  step={6}
                  value={surfaceWidthIn}
                  onChange={(e) => setSurfaceWidthIn(Number(e.target.value))}
                  className="mt-3 w-full accent-[#D8C3A5]"
                />
                <div className="mt-1 flex justify-between font-sans text-[9px] text-[#9E988E] tabular-nums">
                  <span>36 in</span>
                  <span>96 in</span>
                </div>
              </label>
            </div>

            {/* Matched Real RAYAA Pendants */}
            <div className="border-t border-[#D8C3A5]/15 pt-6">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5]">
                  Recommended RAYAA Silhouettes
                </p>
                <span className="font-sans text-[10px] text-[#9E988E]">
                  Adjustable suspension cord
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {matchedPendants.map((pendant) => (
                  <div
                    key={pendant.id}
                    className="flex items-center gap-3 border border-[#D8C3A5]/15 bg-[#0F0F11] p-2.5 transition-colors hover:border-[#D8C3A5]/45"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenProduct(pendant, matchedPendants)}
                      className="h-14 w-14 shrink-0 overflow-hidden border border-[#D8C3A5]/15"
                    >
                      <ProductImage
                        src={pendant.media.image_url}
                        alt={pendant.title}
                        skuCode={pendant.sku_code}
                        vignette="none"
                        className="h-full w-full"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenProduct(pendant, matchedPendants)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="truncate font-serif text-lg font-light text-[#F2EFE9] hover:text-[#D8C3A5]">
                        {pendant.title}
                      </p>
                      <p className="font-sans text-[9px] text-[#9E988E] tabular-nums">
                        {formatHeightInches(pendant)} ·{' '}
                        {isUponInquiry(pendant)
                          ? 'Upon Inquiry'
                          : formatBDT(getUnitPrice(pendant))}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => onAddToBag(pendant)}
                      aria-label={`Add ${pendant.title} to bag`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8C3A5]/30 text-[#D8C3A5] hover:border-[#D8C3A5] hover:bg-[#D8C3A5] hover:text-[#0F0F11]"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
