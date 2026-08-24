import { IMAGES } from "../data/products";
import Reveal from "./Reveal";
import { FlameIcon, LeafIcon, TruckIcon } from "./Icons";

const STEPS = [
  {
    icon: <LeafIcon className="w-5 h-5" />,
    title: "Source",
    body: "Direct trade with 26 farms we visit and can name — premiums of 2–4× the C-price, paid up front against each harvest.",
  },
  {
    icon: <FlameIcon className="w-5 h-5" />,
    title: "Roast",
    body: "Every lot goes into a 12-kilo drum on Monday morning. Light roasts drop at the first sign of sweetness — never a schedule.",
  },
  {
    icon: <TruckIcon className="w-5 h-5" />,
    title: "Rest & ship",
    body: "Bags rest 48 hours, get flushed with nitrogen, and leave the dock before Wednesday. Peak cup: days 5–21.",
  },
];

const STATS: [string, string][] = [
  ["12 kg", "batch size — never bigger"],
  ["26", "farms on first-name terms"],
  ["196 °C", "typical drop temperature"],
  ["48 h", "from drum to dispatch"],
];

export default function Roastery() {
  return (
    <section id="roastery" className="relative bg-espresso text-cream overflow-hidden scroll-mt-16">
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{ backgroundImage: "repeating-linear-gradient(-45deg, #faf5e9 0 2px, transparent 2px 14px)" }}
        aria-hidden
      />
      <div className="coffee-stain coffee-stain-cream w-64 h-64 -right-24 top-16 opacity-60" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* image */}
        <Reveal>
          <div className="relative group">
            <div className="absolute -inset-3 rounded-[26px] border border-ember/40 translate-x-3 translate-y-3 pointer-events-none" aria-hidden />
            <div className="relative rounded-[24px] overflow-hidden border border-cream/10 shadow-lift">
              <img
                src={IMAGES.roastery}
                alt="Freshly roasted coffee beans tumbling from the roaster drum into the cooling tray"
                className="w-full h-[320px] sm:h-[420px] object-cover transition-transform duration-[1.8s] ease-out group-hover:scale-[1.05]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" aria-hidden />
              <p className="absolute bottom-4 left-5 font-mono text-[10px] tracking-[0.2em] uppercase text-cream/80">
                Monday, 4:47 a.m. — first crack, lot 031
              </p>
            </div>
            <span className="stamp-in absolute -top-5 -left-3 sm:-left-6 rounded-full border-2 border-dashed border-ember text-ember bg-espresso px-4 py-2 font-mono text-[10px] tracking-[0.24em] uppercase">
              Est. 2017
            </span>
          </div>
        </Reveal>

        {/* copy */}
        <div>
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-ember">Our roast</p>
            <h2 className="mt-3 font-display font-black tracking-tight text-4xl md:text-5xl leading-[1.02]">
              Twelve kilos at a time,
              <br />
              <em className="font-medium text-ember">never on autopilot.</em>
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-cream/75">
              Big roasters optimize for consistency across ten-thousand-kilo contracts.
              We optimize for the week in front of us — cupping every Monday batch,
              logging every curve, and pulling a coffee the moment it stops singing.
            </p>
          </Reveal>

          <div className="mt-8 space-y-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 110}>
                <div className="flex gap-4 rounded-2xl border border-cream/10 bg-cream/[0.04] p-4 transition-colors duration-300 hover:bg-cream/[0.08] hover:border-ember/40">
                  <span className="shrink-0 grid place-items-center w-11 h-11 rounded-xl bg-ember/15 text-ember">{s.icon}</span>
                  <div>
                    <h3 className="font-display font-bold text-lg leading-none">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-ember/80 mr-2 align-middle">0{i + 1}</span>
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-cream/65">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-px bg-cream/10 border border-cream/10 rounded-2xl overflow-hidden">
              {STATS.map(([v, l]) => (
                <div key={l} className="bg-espresso p-4 flex flex-col-reverse transition-colors duration-300 hover:bg-cream/[0.06]">
                  <dt className="mt-1 font-mono text-[9px] tracking-[0.14em] uppercase text-cream/55 leading-snug">{l}</dt>
                  <dd className="font-display font-black text-2xl text-ember">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
