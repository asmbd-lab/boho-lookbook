import { useState, useEffect } from 'react';
import { Bookmark, Menu, Search, ShoppingBag, X } from 'lucide-react';
import type { ActiveRoute } from '../types/catalog';
import { BohoLogo } from './BohoLogo';

interface HeaderProps {
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  onOpenSearch: () => void;
  onOpenMoodboard: () => void;
  onOpenBag: () => void;
  moodboardCount: number;
  bagCount: number;
}

const NAV_ITEMS: { id: ActiveRoute; label: string; short: string }[] = [
  { id: 'cover', label: 'Cover', short: 'Cover' },
  { id: 'earthenware', label: '01 Earthenware', short: '01 Earthenware' },
  { id: 'orah', label: '02 ORAH Lamps', short: '02 ORAH Lamps' },
  { id: 'rayaa', label: '03 RAYAA Pendants', short: '03 RAYAA Pendants' },
  { id: 'journal', label: 'Journal', short: 'Journal' },
];

export function Header({
  activeRoute,
  onNavigate,
  onOpenSearch,
  onOpenMoodboard,
  onOpenBag,
  moodboardCount,
  bagCount,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (route: ActiveRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled || activeRoute !== 'cover'
            ? 'border-b border-[#D8C3A5]/15 bg-[#0F0F11]/90 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#0F0F11]/85 via-[#0F0F11]/45 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('cover')}
            className="group flex items-center gap-3 text-left shrink-0"
            aria-label="BOHO Editorial Lookbook Home"
          >
            <BohoLogo className="h-[20px] w-auto opacity-95 transition-opacity duration-200 group-hover:opacity-80 sm:h-[22px]" />
            <span
              className="hidden h-3.5 w-px bg-[#D8C3A5]/30 sm:inline-block"
              aria-hidden="true"
            />
            <span className="hidden font-sans text-[10px] font-light uppercase tracking-[0.24em] text-[#9E988E] sm:inline-block">
              Editorial Lookbook
            </span>
          </button>

          {/* Center: Chapter Navigation (Desktop) */}
          <nav
            className="hidden items-center gap-6 lg:flex xl:gap-8"
            aria-label="Editorial chapters"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 font-sans text-[10px] uppercase tracking-[0.2em] transition-colors whitespace-nowrap ${
                    active
                      ? 'text-[#D8C3A5]'
                      : 'text-[#9E988E] hover:text-[#F2EFE9]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-px bg-[#D8C3A5] transition-all duration-300 ${
                      active ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right: Search, Moodboard, Inquiry Bag */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex h-9 w-9 items-center justify-center rounded-sm text-[#F2EFE9]/80 transition-colors hover:bg-[#181512] hover:text-[#D8C3A5]"
              aria-label="Search catalog"
              title="Search catalog"
            >
              <Search className="h-[17px] w-[17px]" strokeWidth={1.4} />
            </button>

            <button
              type="button"
              onClick={onOpenMoodboard}
              className="relative flex h-9 items-center gap-1.5 rounded-sm px-2 text-[#F2EFE9]/80 transition-colors hover:bg-[#181512] hover:text-[#D8C3A5]"
              aria-label={`Open Moodboard (${moodboardCount} saved)`}
              title="Saved Moodboard"
            >
              <Bookmark className="h-[17px] w-[17px]" strokeWidth={1.4} />
              <span className="font-sans text-[10px] tabular-nums tracking-[0.12em] text-[#D8C3A5]">
                {moodboardCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              className="relative flex h-9 items-center gap-1.5 rounded-sm px-2 text-[#F2EFE9]/80 transition-colors hover:bg-[#181512] hover:text-[#D8C3A5]"
              aria-label={`Open Inquiry Bag (${bagCount} items)`}
              title="Inquiry Bag"
            >
              <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.4} />
              <span className="font-sans text-[10px] tabular-nums tracking-[0.12em] text-[#D8C3A5]">
                {bagCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-sm text-[#F2EFE9]/85 transition-colors hover:bg-[#181512] hover:text-[#D8C3A5] lg:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? (
                <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
              ) : (
                <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Chapter Navigation"
        >
          <div
            className="absolute inset-0 bg-[#0F0F11]/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="animate-slide-right absolute inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col border-l border-[#D8C3A5]/20 bg-[#161513] p-6">
            <div className="flex items-center justify-between border-b border-[#D8C3A5]/15 pb-4">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#D8C3A5]">
                Issue 03 Index
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-8 w-8 items-center justify-center text-[#9E988E] hover:text-[#F2EFE9]"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = activeRoute === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between border-b border-[#D8C3A5]/10 py-3.5 text-left font-sans text-[11px] uppercase tracking-[0.2em] transition-colors ${
                      active ? 'text-[#D8C3A5]' : 'text-[#F2EFE9]/80 hover:text-[#D8C3A5]'
                    }`}
                  >
                    <span>{item.short}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#D8C3A5]" />}
                  </button>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-[#D8C3A5]/15 pt-5">
              <p className="font-serif text-sm italic text-[#9E988E]">
                Earthy designs for a slower life — crafted by artisans in Bangladesh.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
