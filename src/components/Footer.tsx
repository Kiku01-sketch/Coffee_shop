import { FormEvent, useState } from "react";
import { CATEGORIES, Category, IMAGES } from "../data/products";
import { LogoMark, PinIcon, ClockIcon, ArrowIcon, CheckIcon } from "./Icons";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Footer({
  onShopCategory,
}: {
  onShopCategory: (c: Category | "all") => void;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("done");
  };

  return (
    <footer id="visit" className="relative bg-espresso text-cream scroll-mt-16">
      {/* newsletter band over beans photo */}
      <div className="relative overflow-hidden border-b border-cream/10">
        <img
          src={IMAGES.beans}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/80 to-espresso/40" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-ember">The Monday list</p>
            <h2 className="mt-2 font-display font-black tracking-tight text-3xl md:text-4xl leading-tight">
              First crack, straight
              <br className="hidden sm:block" /> to your inbox.
            </h2>
            <p className="mt-3 text-sm text-cream/70 max-w-md">
              One email a week: what's hitting the drum, what's nearly gone, and the
              brew recipe we're obsessed with. No drip campaigns — just drip coffee.
            </p>
          </div>
          {status === "done" ? (
            <p className="rise-in flex items-center gap-3 rounded-2xl border border-moss bg-moss/20 px-5 py-4 font-bold text-sm">
              <span className="grid place-items-center w-8 h-8 rounded-full bg-moss shrink-0">
                <CheckIcon className="w-4 h-4" strokeWidth={2.2} />
              </span>
              You're on the list — first crack lands Friday, 7 a.m.
            </p>
          ) : (
            <form onSubmit={subscribe} className="flex flex-col sm:flex-row gap-2.5" noValidate>
              <div className="flex-1">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="you@example.com"
                  className={`w-full rounded-full border bg-cream/10 px-5 h-12 text-sm font-semibold placeholder:text-cream/40 focus:outline-none transition-colors ${
                    status === "error" ? "border-berry" : "border-cream/20 focus:border-ember"
                  }`}
                />
                {status === "error" && (
                  <p className="mt-1.5 ml-4 text-[11px] font-bold text-berry">That email doesn't look right.</p>
                )}
              </div>
              <button
                type="submit"
                className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-ember text-espresso px-7 h-12 font-extrabold text-sm hover:bg-copper hover:text-cream transition-colors active:scale-95"
              >
                Sign me up
                <ArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <a href="#top" className="flex items-center gap-2.5 group w-fit">
            <LogoMark className="w-9 h-9 text-cream transition-transform duration-300 group-hover:-rotate-6" />
            <span className="leading-none">
              <span className="block font-display font-bold text-[17px] tracking-tight">
                Ember <span className="text-ember">&amp;</span> Origin
              </span>
              <span className="block font-mono text-[8.5px] tracking-[0.28em] text-cream/50 mt-1 uppercase">
                Small-batch roasters
              </span>
            </span>
          </a>
          <p className="mt-4 text-sm leading-relaxed text-cream/60 max-w-xs">
            Six coffees, roasted weekly in a converted Pearl District print shop.
            Come smell the Monday roast — the door's open.
          </p>
        </div>

        <nav aria-label="Shop">
          <h3 className="font-mono text-[10px] tracking-[0.24em] uppercase text-cream/45">The shelf</h3>
          <ul className="mt-4 space-y-2.5 text-sm font-semibold">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => onShopCategory(c.id)}
                  className="group inline-flex items-center gap-2 text-cream/75 hover:text-ember transition-colors"
                >
                  <span className="w-0 group-hover:w-3 h-px bg-ember transition-all duration-300" aria-hidden />
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-mono text-[10px] tracking-[0.24em] uppercase text-cream/45">Visit</h3>
          <address className="mt-4 not-italic text-sm text-cream/75 space-y-2.5">
            <p className="flex items-start gap-2.5">
              <PinIcon className="w-4 h-4 mt-0.5 shrink-0 text-ember" />
              514 NW Flanders St<br />Portland, OR 97209
            </p>
            <p className="flex items-start gap-2.5">
              <ClockIcon className="w-4 h-4 mt-0.5 shrink-0 text-ember" />
              <span>
                Tue–Fri · 7 a.m.–4 p.m.
                <br />
                Sat–Sun · 8 a.m.–3 p.m.
              </span>
            </p>
          </address>
          <a
            href="https://www.google.com/maps/search/?api=1&query=514+NW+Flanders+St+Portland+OR"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 h-9 text-xs font-bold text-cream/80 hover:border-ember hover:text-ember transition-colors"
          >
            Get directions <ArrowIcon className="w-3.5 h-3.5 -rotate-45" />
          </a>
        </div>

        <div>
          <h3 className="font-mono text-[10px] tracking-[0.24em] uppercase text-cream/45">Roast log</h3>
          <ul className="mt-4 space-y-2.5 font-mono text-[11px] tracking-wider text-cream/60">
            <li className="flex justify-between gap-3 border-b border-cream/10 pb-2">
              <span>MON</span><span className="text-cream/85">Roast day — all six lots</span>
            </li>
            <li className="flex justify-between gap-3 border-b border-cream/10 pb-2">
              <span>WED</span><span className="text-cream/85">Orders dispatched</span>
            </li>
            <li className="flex justify-between gap-3 border-b border-cream/10 pb-2">
              <span>FRI</span><span className="text-cream/85">Next week's list goes live</span>
            </li>
            <li className="flex justify-between gap-3">
              <span>SAT</span><span className="text-ember">Public cupping · 9 a.m.</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-cream/40">
            © 2026 Ember &amp; Origin Roasting Co. — brewed, not templated.
          </p>
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-cream/40">
            Demo storefront · checkout is simulated
          </p>
        </div>
      </div>
    </footer>
  );
}
