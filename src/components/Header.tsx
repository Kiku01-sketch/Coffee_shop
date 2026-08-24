import { useEffect, useState } from "react";
import { BagIcon, LogoMark, SearchIcon, XIcon } from "./Icons";

export default function Header({
  search,
  setSearch,
  cartCount,
  onOpenCart,
}: {
  search: string;
  setSearch: (v: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const searchField = (
    <div className="relative w-full">
      <SearchIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-cocoa pointer-events-none" />
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search beans, notes, origins…"
        className="w-full rounded-full border border-line bg-cream/80 pl-9 pr-8 py-2 text-sm placeholder:text-cocoa/70 focus:border-copper focus:bg-cream transition-colors"
        aria-label="Search coffee"
      />
      {search && (
        <button
          onClick={() => setSearch("")}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-cocoa hover:text-ink transition-colors"
          aria-label="Clear search"
        >
          <XIcon className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-50 bg-paper/95 backdrop-blur-sm transition-shadow duration-300 ${
        scrolled ? "shadow-[0_6px_24px_-12px_rgba(38,24,15,0.35)]" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 h-16 md:h-[72px]">
          {/* brand */}
          <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
            <LogoMark className="w-9 h-9 text-ink transition-transform duration-300 group-hover:-rotate-6" />
            <span className="leading-none">
              <span className="block font-display font-bold text-[17px] tracking-tight">
                Ember <span className="text-copper">&amp;</span> Origin
              </span>
              <span className="block font-mono text-[8.5px] tracking-[0.28em] text-cocoa mt-1 uppercase">
                Small-batch roasters
              </span>
            </span>
          </a>

          {/* nav */}
          <nav className="hidden md:flex items-center gap-6 ml-8 text-sm font-semibold text-bark">
            <a href="#shop" className="relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-copper after:transition-all hover:after:w-full hover:text-ink transition-colors">
              The shelf
            </a>
            <a href="#roastery" className="relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-copper after:transition-all hover:after:w-full hover:text-ink transition-colors">
              Our roast
            </a>
            <a href="#visit" className="relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-copper after:transition-all hover:after:w-full hover:text-ink transition-colors">
              Visit
            </a>
          </nav>

          <div className="flex-1" />

          {/* desktop search */}
          <div className="hidden lg:block w-64 xl:w-72">{searchField}</div>

          {/* mobile search toggle */}
          <button
            onClick={() => setMobileSearch((v) => !v)}
            className={`lg:hidden w-10 h-10 grid place-items-center rounded-full border transition-colors ${
              mobileSearch || search ? "border-copper text-copper bg-cream" : "border-line text-bark hover:border-copper hover:text-copper"
            }`}
            aria-label="Toggle search"
          >
            {mobileSearch ? <XIcon className="w-4 h-4" /> : <SearchIcon className="w-4 h-4" />}
          </button>

          {/* cart */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-full bg-ink text-cream pl-4 pr-5 h-10 hover:bg-copper transition-colors duration-300 active:scale-95"
            aria-label={`Open cart, ${cartCount} items`}
          >
            <BagIcon className="w-[18px] h-[18px]" />
            <span className="text-sm font-bold">Cart</span>
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="badge-pop absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 grid place-items-center rounded-full bg-ember text-espresso text-[10px] font-extrabold font-mono ring-2 ring-paper"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* mobile search row */}
        {mobileSearch && (
          <div className="lg:hidden pb-3 rise-in">{searchField}</div>
        )}
      </div>
    </header>
  );
}
