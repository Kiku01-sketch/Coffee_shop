import { PRODUCTS } from "../data/products";
import CoffeeBag from "./CoffeeBag";
import { ArrowIcon } from "./Icons";

function RoastStamp() {
  return (
    <div className="absolute -top-4 -right-2 sm:top-2 sm:-right-6 w-24 h-24 sm:w-28 sm:h-28 text-espresso z-10 pointer-events-none">
      <svg viewBox="0 0 100 100" className="spin-slow w-full h-full drop-shadow-md" aria-hidden>
        <defs>
          <path id="stamp-circ" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" fill="none" />
        </defs>
        <circle cx="50" cy="50" r="49" fill="#c4762c" />
        <circle cx="50" cy="50" r="44" fill="none" stroke="#faf5e9" strokeWidth="1" strokeDasharray="2 3" />
        <text fill="#faf5e9" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="2.6">
          <textPath href="#stamp-circ">ROASTED THIS WEEK · SMALL BATCH ·</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 40 40" className="absolute inset-0 m-auto w-9 h-9 text-cream" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
        <path d="M8 26h18v2.5a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7V26Z" />
        <path d="M26 27.5h2.5a3.5 3.5 0 0 1 0 7H26" />
        <path d="M13 21c0-1.6 1.2-1.9 1.2-3.4M18.5 21c0-1.6 1.2-1.9 1.2-3.4" strokeWidth="2" />
      </svg>
    </div>
  );
}

function Steam({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
      <path className="steam-line" d="M15 34c-2-4 2-6 0-10s2-6 0-9" />
      <path className="steam-line" style={{ animationDelay: "1.1s" }} d="M30 36c-2-4 2-6 0-10s2-6 0-9" />
      <path className="steam-line" style={{ animationDelay: "2.2s" }} d="M45 34c-2-4 2-6 0-10s2-6 0-9" />
    </svg>
  );
}

export default function Hero({ onOpenProduct }: { onOpenProduct: (id: string) => void }) {
  const featured = PRODUCTS.find((p) => p.featured) ?? PRODUCTS[0];

  return (
    <section id="top" className="relative overflow-hidden">
      {/* ambient washes */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(55%_45%_at_82%_8%,rgba(196,118,44,0.16),transparent_70%)]" aria-hidden />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(45%_40%_at_4%_85%,rgba(76,91,64,0.12),transparent_70%)]" aria-hidden />
      <div className="coffee-stain w-52 h-52 -left-16 top-24 hidden md:block" aria-hidden />
      <div className="coffee-stain w-32 h-32 left-24 -bottom-10 opacity-70" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-16 pb-14 md:pb-20 grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* copy */}
        <div className="lg:col-span-7">
          <p className="flex items-center gap-2.5 font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase text-copper-deep">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-ember opacity-60 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-copper" />
            </span>
            Portland, OR — roasted weekly since 2017
          </p>

          <h1 className="mt-5 font-display font-black tracking-tight leading-[0.98] text-[clamp(2.7rem,7.2vw,5.4rem)]">
            Six coffees.
            <br />
            <em className="font-medium text-copper">Roasted Monday.</em>
            <br />
            Gone by Friday.
          </h1>

          <p className="mt-6 max-w-lg text-[15px] sm:text-base leading-relaxed text-bark">
            We buy small lots from twenty-six farms we can name, roast them twelve
            kilos at a time, and ship within 48 hours of the drum stopping. When a
            lot runs out, it's gone — that's the deal.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink text-cream px-7 py-3.5 font-bold text-sm hover:bg-copper transition-colors duration-300 active:scale-95"
            >
              Shop the shelf
              <ArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#roastery"
              className="inline-flex items-center gap-2 font-bold text-sm text-bark hover:text-copper transition-colors border-b-2 border-line hover:border-copper pb-0.5"
            >
              How we roast
            </a>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {[
              ["26", "partner farms"],
              ["48 h", "roaster to door"],
              ["4.9★", "from 2,300 cups"],
            ].map(([v, l]) => (
              <div key={l} className="flex items-baseline gap-2">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display font-bold text-2xl text-ink">{v}</dd>
                <dd className="font-mono text-[10px] tracking-[0.14em] uppercase text-cocoa">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* featured bag */}
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-[340px]">
            <RoastStamp />

            <button
              onClick={() => onOpenProduct(featured.id)}
              className="group block w-full text-left"
              aria-label={`View ${featured.name} details`}
            >
              <div className="relative rounded-t-[999px] rounded-b-[28px] bg-sand border border-line px-8 pt-16 pb-8 overflow-hidden transition-shadow duration-500 group-hover:shadow-lift">
                <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(250,245,233,0.65),transparent_70%)]" aria-hidden />
                <Steam className="absolute top-6 left-1/2 -translate-x-1/2 w-20 text-copper/70" />
                <CoffeeBag
                  product={featured}
                  className="relative w-44 sm:w-52 mx-auto drop-shadow-xl transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:-translate-y-2 group-hover:scale-[1.03]"
                />
                <div className="relative mt-5 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-cocoa">This week's feature</p>
                    <p className="font-display font-bold text-lg leading-tight">{featured.name}</p>
                  </div>
                  <span className="shrink-0 grid place-items-center w-10 h-10 rounded-full bg-ink text-cream transition-all duration-300 group-hover:bg-copper group-hover:rotate-[-8deg]">
                    <ArrowIcon className="w-4 h-4 -rotate-45" />
                  </span>
                </div>
              </div>
            </button>

            {/* floating spec chips */}
            <div className="drift absolute -left-6 sm:-left-12 top-28 rounded-full bg-cream border border-line px-3.5 py-1.5 font-mono text-[10px] tracking-wider text-bark shadow-card" style={{ "--drift-rot": "-4deg" } as React.CSSProperties}>
              Washed · SL28
            </div>
            <div className="drift absolute -right-3 sm:-right-10 top-1/2 rounded-full bg-cream border border-line px-3.5 py-1.5 font-mono text-[10px] tracking-wider text-bark shadow-card" style={{ "--drift-rot": "3deg", animationDelay: "1.4s" } as React.CSSProperties}>
              1,700–1,900 m
            </div>
            <div className="drift absolute left-6 -bottom-4 rounded-full bg-espresso text-cream px-3.5 py-1.5 font-mono text-[10px] tracking-wider shadow-card" style={{ animationDelay: "0.7s" } as React.CSSProperties}>
              Cup score 88.5
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
