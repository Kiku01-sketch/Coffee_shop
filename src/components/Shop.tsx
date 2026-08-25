import { CATEGORIES, Category, Product, fmt, unitPrice } from "../data/products";
import CoffeeBag from "./CoffeeBag";
import Reveal from "./Reveal";
import { BagIcon, CheckIcon, SearchIcon, XIcon } from "./Icons";

type Sort = "featured" | "price-asc" | "price-desc" | "roast";

const CATEGORY_SHORT: Record<Category, string> = {
  "single-origin": "Single origin",
  blend: "Blend",
  decaf: "Decaf",
};

function RoastDots({ roast, dark }: { roast: number; dark?: boolean }) {
  return (
    <span className="flex items-center gap-1" title={`Roast level ${roast}/5`} aria-label={`Roast level ${roast} of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`w-[7px] h-[7px] rounded-full transition-colors ${
            i < roast ? (dark ? "bg-cream" : "bg-ink") : dark ? "bg-cream/25" : "bg-line"
          }`}
        />
      ))}
    </span>
  );
}

function ProductCard({
  product,
  index,
  onAdd,
  onOpen,
}: {
  product: Product;
  index: number;
  onAdd: (p: Product) => void;
  onOpen: (id: string) => void;
}) {
  return (
    <Reveal delay={(index % 3) * 90}>
      <article className="group relative flex flex-col rounded-[22px] border border-line bg-cream overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift hover:border-copper/40">
        {/* tinted stage */}
        <button
          onClick={() => onOpen(product.id)}
          className="relative block cursor-pointer text-left"
          aria-label={`View details for ${product.name}`}
        >
          <div
            className="relative px-6 pt-7 pb-2 overflow-hidden"
            style={{ backgroundColor: `${product.bagColor}24` }}
          >
            <div
              className="absolute inset-0 opacity-[0.05] pointer-events-none"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, #26180f 0 2px, transparent 2px 14px)",
              }}
              aria-hidden
            />
            <span className="absolute top-4 left-4 rounded-full bg-cream/90 border border-line px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] uppercase text-bark">
              {product.lot}
            </span>
            <span className="absolute top-4 right-4">
              <RoastDots roast={product.roast} />
            </span>
            <CoffeeBag
              product={product}
              className="w-36 sm:w-40 mx-auto drop-shadow-lg transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:-translate-y-1.5 group-hover:scale-[1.04]"
            />
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 rounded-full bg-espresso/90 text-cream px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase whitespace-nowrap">
              Cupping notes →
            </span>
          </div>
        </button>

        {/* copy */}
        <div className="flex flex-col flex-1 p-5 pt-3">
          <p className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-copper-deep">
            {CATEGORY_SHORT[product.category]} · {product.roastLabel} roast
          </p>
          <h3 className="mt-1.5 font-display font-bold text-[22px] leading-tight">
            {product.name}
          </h3>
          <p className="mt-0.5 text-sm text-cocoa">{product.origin} — {product.region}</p>

          <ul className="mt-3 mb-4 flex flex-wrap gap-1.5">
            {product.notes.map((n) => (
              <li key={n} className="rounded-full bg-sand/80 border border-line/70 px-2.5 py-0.5 text-[11px] font-semibold text-bark">
                {n}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-4 border-t border-line/70 flex items-center justify-between gap-3">
            <p className="leading-none">
              <span className="font-display font-bold text-xl">{fmt(product.price)}</span>
              <span className="block mt-1 font-mono text-[9px] tracking-[0.12em] uppercase text-cocoa">/ 250 g</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpen(product.id)}
                className="h-10 px-4 rounded-full border border-line text-sm font-bold text-bark hover:border-ink hover:text-ink transition-colors active:scale-95"
              >
                Details
              </button>
              <button
                onClick={() => onAdd(product)}
                className="h-10 px-4 rounded-full bg-ink text-cream text-sm font-bold inline-flex items-center gap-1.5 hover:bg-copper transition-all duration-300 active:scale-95"
                aria-label={`Add ${product.name} to cart`}
              >
                <BagIcon className="w-4 h-4" />
                Add
              </button>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Shop({
  products,
  total,
  search,
  onClearSearch,
  category,
  onCategory,
  sort,
  onSort,
  onAdd,
  onOpen,
}: {
  products: Product[];
  total: number;
  search: string;
  onClearSearch: () => void;
  category: Category | "all";
  onCategory: (c: Category | "all") => void;
  sort: Sort;
  onSort: (s: Sort) => void;
  onAdd: (p: Product) => void;
  onOpen: (id: string) => void;
}) {
  return (
    <section id="shop" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 scroll-mt-24">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-copper-deep">The shelf · this week</p>
            <h2 className="mt-2 font-display font-black tracking-tight text-4xl md:text-5xl">
              What's in <em className="font-medium text-copper">the hopper</em>
            </h2>
          </div>
          <p className="font-mono text-xs text-cocoa tracking-wider">
            {products.length} of {total} coffees
            {search && (
              <>
                {" · "}matching “{search}”
                <button onClick={onClearSearch} className="ml-2 inline-flex items-center gap-1 text-copper-deep hover:text-ink font-semibold transition-colors">
                  clear <XIcon className="w-3 h-3" />
                </button>
              </>
            )}
          </p>
        </div>
      </Reveal>

      {/* filter bar */}
      <Reveal delay={80}>
        <div className="sticky top-16 md:top-[72px] z-30 -mx-4 sm:-mx-6 lg:-mx-8 mt-7 px-4 sm:px-6 lg:px-8 py-3 bg-paper/95 backdrop-blur-sm border-y border-line/80">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar flex-1 py-0.5">
              {CATEGORIES.map((c) => {
                const active = category === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => onCategory(c.id)}
                    className={`shrink-0 rounded-full px-4 h-9 text-sm font-bold transition-all duration-300 active:scale-95 ${
                      active
                        ? "bg-ink text-cream shadow-card"
                        : "border border-line bg-cream/70 text-bark hover:border-copper hover:text-copper-deep"
                    }`}
                    aria-pressed={active}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
            <label className="relative shrink-0">
              <span className="sr-only">Sort coffees</span>
              <select
                value={sort}
                onChange={(e) => onSort(e.target.value as Sort)}
                className="appearance-none h-9 rounded-full border border-line bg-cream/70 pl-4 pr-9 text-sm font-bold text-bark cursor-pointer hover:border-copper transition-colors focus:border-copper"
              >
                <option value="featured">Sort · Featured</option>
                <option value="price-asc">Price · low → high</option>
                <option value="price-desc">Price · high → low</option>
                <option value="roast">Roast · light → dark</option>
              </select>
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-cocoa" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </label>
          </div>
        </div>
      </Reveal>

      {/* grid */}
      {products.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onAdd={onAdd} onOpen={onOpen} />
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center py-14 border border-dashed border-line rounded-[24px] bg-cream/50">
          <span className="inline-grid place-items-center w-16 h-16 rounded-full bg-sand text-cocoa">
            <SearchIcon className="w-7 h-7" />
          </span>
          <h3 className="mt-5 font-display font-bold text-2xl">Nothing in the hopper</h3>
          <p className="mt-2 text-sm text-cocoa max-w-sm mx-auto">
            No coffees match “{search}”. Try a tasting note like <em>plum</em>, an origin like{" "}
            <em>Kenya</em>, or clear your filters.
          </p>
          <button
            onClick={onClearSearch}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink text-cream px-6 py-3 text-sm font-bold hover:bg-copper transition-colors active:scale-95"
          >
            <CheckIcon className="w-4 h-4" />
            Show all coffee
          </button>
        </div>
      )}

      {/* shelf footnote */}
      <Reveal delay={100}>
        <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10.5px] tracking-[0.14em] uppercase text-cocoa">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-ember" aria-hidden />
          Every bag ships within 24 h of roasting · 1 kg bags save ~15% · grind-to-order, always free
        </p>
      </Reveal>
    </section>
  );
}
