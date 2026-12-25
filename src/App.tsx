import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Bookmark, X } from 'lucide-react';
import catalogJson from './data/catalog.json';
import { CHAPTER_EDITORIAL } from './data/editorial';
import type {
  ActiveRoute,
  CatalogDataset,
  CatalogProduct,
  ChapterId,
  InquiryBagItem,
} from './types/catalog';
import {
  clearMoodboardParamFromUrl,
  decodeMoodboardIds,
  encodeMoodboardShareUrl,
  resolveBagItems,
} from './utils/catalog';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { IssueCover } from './components/IssueCover';
import { ChapterSpread } from './components/ChapterSpread';
import { OrahLightPlanner } from './components/OrahLightPlanner';
import { RayaaDropPlanner } from './components/RayaaDropPlanner';
import { CatalogGrid } from './components/CatalogGrid';
import { ProductSpotlight } from './components/ProductSpotlight';
import { JournalView } from './components/JournalView';
import { SearchModal } from './components/SearchModal';
import { MoodboardDrawer } from './components/MoodboardDrawer';
import { InquiryBagDrawer } from './components/InquiryBagDrawer';
import { CompareBar } from './components/CompareBar';
import { CompareModal } from './components/CompareModal';
import { PrintSpecSheet, type PrintTarget } from './components/PrintSpecSheet';
import { Toast } from './components/Toast';

const DATASET = catalogJson as CatalogDataset;
const ALL_PRODUCTS: CatalogProduct[] = DATASET.products;
const PRODUCT_MAP = new Map<number, CatalogProduct>(
  ALL_PRODUCTS.map((product) => [product.id, product])
);

const STORAGE_KEYS = {
  moodboard: 'boho_lookbook_moodboard_v1',
  bag: 'boho_lookbook_bag_v1',
};

function readStoredIds(key: string): number[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

function readStoredBag(key: string): InquiryBagItem[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is InquiryBagItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.productId === 'number' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

const NEXT_ROUTE_META: Record<
  ChapterId,
  { route: ActiveRoute; eyebrow: string; title: string; cta: string }
> = {
  earthenware: {
    route: 'orah',
    eyebrow: 'Next Chapter · 02',
    title: 'ORAH Terracotta Lamps',
    cta: 'Turn to Chapter 02',
  },
  orah: {
    route: 'rayaa',
    eyebrow: 'Next Chapter · 03',
    title: 'RAYAA Ceiling Pendant Lights',
    cta: 'Turn to Chapter 03',
  },
  rayaa: {
    route: 'journal',
    eyebrow: 'Continue Reading',
    title: 'Editorial Journal · Issue 03',
    cta: 'Open the Journal',
  },
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>('cover');
  const [initialCollection, setInitialCollection] = useState<string | undefined>(
    undefined
  );
  const [pinnedIds, setPinnedIds] = useState<number[]>(() =>
    typeof window !== 'undefined' ? readStoredIds(STORAGE_KEYS.moodboard) : []
  );
  const [bag, setBag] = useState<InquiryBagItem[]>(() =>
    typeof window !== 'undefined' ? readStoredBag(STORAGE_KEYS.bag) : []
  );

  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [sharedBoardIds, setSharedBoardIds] = useState<number[]>(() => {
    if (typeof window === 'undefined') return [];
    const incoming = decodeMoodboardIds(window.location.search, PRODUCT_MAP);
    if (incoming.length === 0) return [];
    const local = readStoredIds(STORAGE_KEYS.moodboard);
    const sameSet =
      incoming.length === local.length &&
      incoming.every((id) => local.includes(id));
    return sameSet ? [] : incoming;
  });
  const [printTarget, setPrintTarget] = useState<PrintTarget | null>(null);

  const [spotlightState, setSpotlightState] = useState<{
    product: CatalogProduct;
    siblings: CatalogProduct[];
  } | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [moodboardOpen, setMoodboardOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const printTimerRef = useRef<number | null>(null);

  // Clear print target once browser print dialog closes
  useEffect(() => {
    const handleAfterPrint = () => {
      setPrintTarget(null);
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('afterprint', handleAfterPrint);
      if (printTimerRef.current) {
        window.clearTimeout(printTimerRef.current);
      }
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Persist Moodboard & Inquiry Bag in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.moodboard, JSON.stringify(pinnedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [pinnedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  const productMap = PRODUCT_MAP;

  const productsByChapter = useMemo(() => {
    return {
      earthenware: ALL_PRODUCTS.filter((p) => p.chapter === 'earthenware'),
      orah: ALL_PRODUCTS.filter((p) => p.chapter === 'orah'),
      rayaa: ALL_PRODUCTS.filter((p) => p.chapter === 'rayaa'),
    };
  }, []);

  const chapterMetaMap = useMemo(() => {
    return new Map(DATASET.catalog_meta.chapters.map((c) => [c.id, c]));
  }, []);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const handleNavigate = useCallback((route: ActiveRoute) => {
    setInitialCollection(undefined);
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenEonCollection = useCallback(() => {
    setInitialCollection('EON Collection');
    setActiveRoute('earthenware');
    window.setTimeout(() => {
      document
        .getElementById('grid-earthenware')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  }, []);

  const isPinned = useCallback(
    (productId: number) => pinnedIds.includes(productId),
    [pinnedIds]
  );

  const handleTogglePin = useCallback(
    (product: CatalogProduct) => {
      setPinnedIds((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          notify(`Removed ${product.title} from Moodboard`);
          return prev.filter((id) => id !== product.id);
        }
        notify(`Pinned ${product.title} to Moodboard`);
        return [product.id, ...prev];
      });
    },
    [notify]
  );

  const handleAddToBag = useCallback(
    (product: CatalogProduct) => {
      setBag((prev) => {
        const existing = prev.find((item) => item.productId === product.id);
        if (existing) {
          return prev.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [...prev, { productId: product.id, quantity: 1 }];
      });
      notify(`Added ${product.title} to Inquiry Bag`);
    },
    [notify]
  );

  const handleAddManyToBag = useCallback(
    (products: CatalogProduct[]) => {
      const unique = products.filter(
        (product, index, arr) =>
          arr.findIndex((candidate) => candidate.id === product.id) === index
      );
      if (unique.length === 0) return;
      setBag((prev) => {
        const next = [...prev];
        for (const product of unique) {
          const idx = next.findIndex((item) => item.productId === product.id);
          if (idx >= 0) {
            next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          } else {
            next.push({ productId: product.id, quantity: 1 });
          }
        }
        return next;
      });
      notify(
        `Added ${unique.length} ${unique.length === 1 ? 'piece' : 'pieces'} to Inquiry Bag`
      );
    },
    [notify]
  );

  const isCompared = useCallback(
    (productId: number) => compareIds.includes(productId),
    [compareIds]
  );

  const handleToggleCompare = useCallback(
    (product: CatalogProduct) => {
      setCompareIds((prev) => {
        if (prev.includes(product.id)) {
          notify(`Removed ${product.title} from comparison`);
          return prev.filter((id) => id !== product.id);
        }
        if (prev.length >= 4) {
          notify('Comparison tray holds up to 4 pieces');
          return prev;
        }
        notify(`Added ${product.title} to comparison`);
        return [...prev, product.id];
      });
    },
    [notify]
  );

  const handleRemoveFromCompare = useCallback((productId: number) => {
    setCompareIds((prev) => {
      const next = prev.filter((id) => id !== productId);
      if (next.length === 0) {
        setCompareOpen(false);
      }
      return next;
    });
  }, []);

  const handleClearCompare = useCallback(() => {
    setCompareIds([]);
    setCompareOpen(false);
    notify('Comparison tray cleared');
  }, [notify]);

  const handleCopyShareLink = useCallback(async () => {
    const shareUrl = encodeMoodboardShareUrl(pinnedIds);
    try {
      await navigator.clipboard.writeText(shareUrl);
      notify('Shareable moodboard link copied');
    } catch {
      try {
        const el = document.createElement('textarea');
        el.value = shareUrl;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        notify('Shareable moodboard link copied');
      } catch {
        notify('Unable to copy link in this browser');
      }
    }
  }, [pinnedIds, notify]);

  const handleMergeSharedBoard = useCallback(() => {
    if (sharedBoardIds.length === 0) return;
    setPinnedIds((prev) => {
      const next = [...prev];
      for (const id of sharedBoardIds) {
        if (!next.includes(id)) next.push(id);
      }
      return next;
    });
    clearMoodboardParamFromUrl();
    setSharedBoardIds([]);
    setMoodboardOpen(true);
    notify('Merged shared pieces into your Moodboard');
  }, [sharedBoardIds, notify]);

  const handleReplaceWithSharedBoard = useCallback(() => {
    if (sharedBoardIds.length === 0) return;
    setPinnedIds(sharedBoardIds);
    clearMoodboardParamFromUrl();
    setSharedBoardIds([]);
    setMoodboardOpen(true);
    notify('Loaded shared Moodboard');
  }, [sharedBoardIds, notify]);

  const handleDismissSharedBoard = useCallback(() => {
    clearMoodboardParamFromUrl();
    setSharedBoardIds([]);
  }, []);

  const triggerPrint = useCallback((target: PrintTarget) => {
    setPrintTarget(target);
    if (printTimerRef.current) {
      window.clearTimeout(printTimerRef.current);
    }
    window.requestAnimationFrame(() => {
      printTimerRef.current = window.setTimeout(() => {
        window.print();
      }, 120);
    });
  }, []);

  const handleUpdateQty = useCallback((productId: number, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveFromBag = useCallback((productId: number) => {
    setBag((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const handleOpenProduct = useCallback(
    (product: CatalogProduct, siblings: CatalogProduct[]) => {
      setSpotlightState({ product, siblings });
    },
    []
  );

  const resolvedBagItems = useMemo(
    () => resolveBagItems(bag, productMap),
    [bag, productMap]
  );

  const bagCount = useMemo(
    () => resolvedBagItems.reduce((sum, item) => sum + item.quantity, 0),
    [resolvedBagItems]
  );

  const pinnedProducts = useMemo(
    () =>
      pinnedIds
        .map((id) => productMap.get(id))
        .filter((p): p is CatalogProduct => Boolean(p)),
    [pinnedIds, productMap]
  );

  const compareProducts = useMemo(
    () =>
      compareIds
        .map((id) => productMap.get(id))
        .filter((p): p is CatalogProduct => Boolean(p)),
    [compareIds, productMap]
  );

  // Featured cover spotlight carousel (1 iconic piece per chapter)
  const heroSpotlightProducts = useMemo(
    () =>
      [6524, 6877, 7287, 8097]
        .map((id) => productMap.get(id))
        .filter((p): p is CatalogProduct => Boolean(p)),
    [productMap]
  );

  const chapterCovers = useMemo(() => {
    const entries: {
      id: ChapterId;
      num: string;
      eyebrow: string;
      title: string;
      subtitle: string;
      productId: number;
    }[] = [
      {
        id: 'earthenware',
        num: '01',
        eyebrow: 'Eight Curated Series',
        title: 'Earthenware & Pottery',
        subtitle: 'Sculptural vessels rooted in raw clay, smoke, and time.',
        productId: 6524,
      },
      {
        id: 'orah',
        num: '02',
        eyebrow: 'ORAH Series',
        title: 'ORAH Terracotta Lamps',
        subtitle: 'Fire-aged clay bases crowned with woven fibre light.',
        productId: 6877,
      },
      {
        id: 'rayaa',
        num: '03',
        eyebrow: 'RAYAA Series',
        title: 'RAYAA Pendant Lights',
        subtitle: 'Suspended macramé, jute, linen, and clay-bead shades.',
        productId: 7287,
      },
    ];

    return entries
      .map((entry) => {
        const product =
          productMap.get(entry.productId) ?? productsByChapter[entry.id][0];
        if (!product) return null;
        return {
          ...entry,
          count: productsByChapter[entry.id].length,
          product,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [productMap, productsByChapter]);

  const activeChapterId: ChapterId | null =
    activeRoute === 'earthenware' ||
    activeRoute === 'orah' ||
    activeRoute === 'rayaa'
      ? activeRoute
      : null;

  const activeChapterProducts = activeChapterId
    ? productsByChapter[activeChapterId]
    : [];
  const activeChapterMeta = activeChapterId
    ? chapterMetaMap.get(activeChapterId)
    : undefined;

  return (
    <>
      <div
        className={`no-print min-h-screen bg-[#0F0F11] text-[#F2EFE9] ${
          compareProducts.length > 0 ? 'pb-16' : ''
        }`}
      >
        <Header
          activeRoute={activeRoute}
          onNavigate={handleNavigate}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenMoodboard={() => setMoodboardOpen(true)}
          onOpenBag={() => setBagOpen(true)}
          moodboardCount={pinnedProducts.length}
          bagCount={bagCount}
        />

        {/* Non-blocking Shared Moodboard URL Banner */}
        {sharedBoardIds.length > 0 && !moodboardOpen && (
          <div
            className="fixed inset-x-3 top-[74px] z-30 mx-auto max-w-2xl border border-[#D8C3A5]/35 bg-[#181512]/90 px-4 py-3 shadow-[0_18px_48px_rgba(0,0,0,0.45)] backdrop-blur-md"
            role="status"
            aria-live="polite"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Bookmark
                  className="h-3.5 w-3.5 shrink-0 text-[#D8C3A5]"
                  strokeWidth={1.6}
                />
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#F2EFE9]">
                  Shared moodboard link ·{' '}
                  <span className="text-[#D8C3A5] tabular-nums">
                    {sharedBoardIds.length}{' '}
                    {sharedBoardIds.length === 1 ? 'piece' : 'pieces'}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleMergeSharedBoard}
                  className="border border-[#D8C3A5]/45 px-2.5 py-1 font-sans text-[9px] uppercase tracking-[0.18em] text-[#D8C3A5] transition-colors hover:border-[#D8C3A5] hover:bg-[#D8C3A5] hover:text-[#0F0F11]"
                >
                  Merge
                </button>
                <button
                  type="button"
                  onClick={handleReplaceWithSharedBoard}
                  className="border border-[#D8C3A5]/25 px-2.5 py-1 font-sans text-[9px] uppercase tracking-[0.18em] text-[#F2EFE9]/85 transition-colors hover:border-[#D8C3A5]/60 hover:text-[#F2EFE9]"
                >
                  Replace
                </button>
                <button
                  type="button"
                  onClick={handleDismissSharedBoard}
                  aria-label="Dismiss shared moodboard notice"
                  className="p-1 text-[#9E988E] transition-colors hover:text-[#F2EFE9]"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        )}

        <main className="min-h-screen">
          {activeRoute === 'cover' && (
            <IssueCover
              totalProducts={ALL_PRODUCTS.length}
              chapterCounts={{
                earthenware: productsByChapter.earthenware.length,
                orah: productsByChapter.orah.length,
                rayaa: productsByChapter.rayaa.length,
              }}
              heroSpotlightProducts={heroSpotlightProducts}
              chapterCovers={chapterCovers}
              onEnterChapter={(ch) => handleNavigate(ch)}
              onOpenEonCollection={handleOpenEonCollection}
              onOpenJournal={() => handleNavigate('journal')}
              onOpenProduct={handleOpenProduct}
              onAddToBag={handleAddToBag}
              onTogglePin={handleTogglePin}
              isPinned={isPinned}
            />
          )}

          {activeChapterId && activeChapterMeta && (
            <div key={activeChapterId} className="animate-fade-soft">
              <ChapterSpread
                key={`spread-${activeChapterId}`}
                editorial={CHAPTER_EDITORIAL[activeChapterId]}
                products={activeChapterProducts}
                productMap={productMap}
                onOpenProduct={handleOpenProduct}
                onAddToBag={handleAddToBag}
                onTogglePin={handleTogglePin}
                isPinned={isPinned}
                onScrollToGrid={() => {
                  document
                    .getElementById(`grid-${activeChapterId}`)
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              />

              {activeChapterId === 'orah' && (
                <OrahLightPlanner
                  products={activeChapterProducts}
                  onOpenProduct={handleOpenProduct}
                  onAddToBag={handleAddToBag}
                />
              )}

              {activeChapterId === 'rayaa' && (
                <RayaaDropPlanner
                  products={activeChapterProducts}
                  onOpenProduct={handleOpenProduct}
                  onAddToBag={handleAddToBag}
                />
              )}

              <CatalogGrid
                key={`grid-${activeChapterId}-${
                  activeChapterId === 'earthenware' ? initialCollection ?? 'ALL' : 'ALL'
                }`}
                chapterId={activeChapterId}
                chapterLabel={activeChapterMeta.label}
                products={activeChapterProducts}
                collections={activeChapterMeta.collections}
                initialCollection={
                  activeChapterId === 'earthenware' ? initialCollection : undefined
                }
                onOpenProduct={handleOpenProduct}
                onAddToBag={handleAddToBag}
                onTogglePin={handleTogglePin}
                isPinned={isPinned}
                onToggleCompare={handleToggleCompare}
                isCompared={isCompared}
              />

              {/* Next Chapter Editorial Bridge */}
              <section className="border-t border-[#D8C3A5]/15 bg-[#161513] py-16">
                <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-10">
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]">
                      {NEXT_ROUTE_META[activeChapterId].eyebrow}
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-light text-[#F2EFE9] sm:text-4xl">
                      {NEXT_ROUTE_META[activeChapterId].title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleNavigate(NEXT_ROUTE_META[activeChapterId].route)
                    }
                    className="group inline-flex items-center gap-3 border border-[#D8C3A5]/45 px-7 py-3.5 font-sans text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5] transition-colors hover:border-[#D8C3A5] hover:bg-[#D8C3A5] hover:text-[#0F0F11]"
                  >
                    {NEXT_ROUTE_META[activeChapterId].cta}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.6}
                    />
                  </button>
                </div>
              </section>
            </div>
          )}

          {activeRoute === 'journal' && (
            <JournalView
              productMap={productMap}
              onEnterChapter={(ch) => handleNavigate(ch)}
            />
          )}
        </main>

        <Footer onNavigate={handleNavigate} totalProducts={ALL_PRODUCTS.length} />

        {/* Full-Screen Editorial Product Spotlight Modal */}
        {spotlightState && (
          <ProductSpotlight
            product={spotlightState.product}
            allProducts={ALL_PRODUCTS}
            siblingList={spotlightState.siblings}
            onSelectProduct={(next) =>
              setSpotlightState((prev) =>
                prev
                  ? { ...prev, product: next }
                  : { product: next, siblings: [next] }
              )
            }
            onClose={() => setSpotlightState(null)}
            onAddToBag={handleAddToBag}
            onAddManyToBag={handleAddManyToBag}
            onTogglePin={handleTogglePin}
            isPinned={isPinned(spotlightState.product.id)}
            onToggleCompare={handleToggleCompare}
            isCompared={isCompared(spotlightState.product.id)}
            onPrintSpec={(product) => triggerPrint({ type: 'spotlight', product })}
          />
        )}

        {/* Live Search Modal */}
        <SearchModal
          isOpen={searchOpen}
          products={ALL_PRODUCTS}
          onClose={() => setSearchOpen(false)}
          onSelectProduct={handleOpenProduct}
          onAddToBag={handleAddToBag}
        />

        {/* Saved Moodboard Drawer */}
        <MoodboardDrawer
          isOpen={moodboardOpen}
          pinnedProducts={pinnedProducts}
          onClose={() => setMoodboardOpen(false)}
          onRemovePin={handleTogglePin}
          onMoveToBag={(product) => handleAddToBag(product)}
          onOpenProduct={handleOpenProduct}
          onClearAll={() => {
            setPinnedIds([]);
            notify('Moodboard cleared');
          }}
          onCopyShareLink={handleCopyShareLink}
          onPrintBoard={() =>
            triggerPrint({ type: 'moodboard', items: pinnedProducts })
          }
          sharedNoticeCount={sharedBoardIds.length}
          onMergeShared={handleMergeSharedBoard}
          onReplaceWithShared={handleReplaceWithSharedBoard}
          onDismissShared={handleDismissSharedBoard}
        />

        {/* Inquiry Bag Drawer */}
        <InquiryBagDrawer
          isOpen={bagOpen}
          items={resolvedBagItems}
          onClose={() => setBagOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveFromBag}
          onClearBag={() => {
            setBag([]);
            notify('Inquiry Bag cleared');
          }}
          onOpenProduct={handleOpenProduct}
          onPrintBag={() =>
            triggerPrint({ type: 'bag', items: resolvedBagItems })
          }
          onNotify={notify}
        />

        {/* Docked Bottom Side-by-Side Comparison Tray */}
        <CompareBar
          items={compareProducts}
          onOpenCompare={() => setCompareOpen(true)}
          onRemove={handleRemoveFromCompare}
          onClear={handleClearCompare}
        />

        {/* Full-Width Side-by-Side Comparison Overlay */}
        <CompareModal
          isOpen={compareOpen}
          items={compareProducts}
          onClose={() => setCompareOpen(false)}
          onRemove={handleRemoveFromCompare}
          onClear={handleClearCompare}
          onAddToBag={handleAddToBag}
          onOpenProduct={(product, list) => {
            setCompareOpen(false);
            handleOpenProduct(product, list);
          }}
        />

        <Toast message={toastMessage} />
      </div>

      {/* Archival Light-Paper Printable Spec Sheet */}
      <PrintSpecSheet target={printTarget} />
    </>
  );
}
