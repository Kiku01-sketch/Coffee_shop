const ITEMS = [
  "Roasted every Monday",
  "Free shipping over $40",
  "Paper Lantern · Kenya AA just landed",
  "48 hours from roaster to doorstep",
  "Six coffees on the shelf — no warehouse",
  "Cupping bar open Saturdays, 9 am",
  "Compostable bags, carbon-neutral post",
];

function Row() {
  return (
    <>
      {ITEMS.map((item, i) => (
        <span key={i} className="flex items-center gap-6 pr-6">
          <span className="whitespace-nowrap font-mono text-[11px] tracking-[0.18em] uppercase text-cream/85">
            {item}
          </span>
          <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-ember shrink-0" fill="currentColor" aria-hidden>
            <path d="M9 2.5c-2.6.5-5 2.3-5.7 4.9-.5 2 .3 3.6 2.2 4.1-.9-1.4-.8-3 .2-4.7 1-1.7 2-3 3.3-4.3Z" />
          </svg>
        </span>
      ))}
    </>
  );
}

export default function Ticker() {
  return (
    <div className="marquee overflow-hidden bg-espresso border-y border-ink/40 py-2.5" aria-hidden>
      <div className="marquee-track">
        <div className="flex items-center">
          <Row />
        </div>
        <div className="flex items-center">
          <Row />
        </div>
      </div>
    </div>
  );
}
