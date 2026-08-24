import { useEffect, useState } from "react";
import {
  CATEGORY_LABEL,
  GRINDS,
  Grind,
  Product,
  WEIGHTS,
  Weight,
  fmt,
  unitPrice,
} from "../data/products";
import CoffeeBag from "./CoffeeBag";
import {
  CheckIcon,
  ClockIcon,
  DropIcon,
  LeafIcon,
  MinusIcon,
  MountainIcon,
  PlusIcon,
  TruckIcon,
  XIcon,
} from "./Icons";

function BrewBar({ label, value, delay }: { label: string; value: number; delay: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] font-bold">
        <span>{label}</span>
        <span className="font-mono text-[10px] text-cocoa">{value}%</span>
      </div>
      <div className="mt-1 h-1.5 rounded-full bg-sand overflow-hidden">
        <div
          className="bar-fill h-full rounded-full bg-copper"
          style={{ width: `${value}%`, animationDelay: `${delay}ms` }}
        />
      </div>
    </div>
  );
}

export default function ProductModal({
  product,
  onClose,
  onAdd,
}: {
  product: Product;
  onClose: () => void;
  onAdd: (p: Product, weight: Weight, grind: Grind, qty: number) => void;
}) {
  const [weight, setWeight] = useState<Weight>("250g");
  const [grind, setGrind] = useState<Grind>("whole");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setWeight("250g");
    setGrind("whole");
    setQty(1);
    setAdded(false);
  }, [product.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const price = unitPrice(product, weight);
  const total = price * qty;

  const handleAdd = () => {
    onAdd(product, weight, grind, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  const specs = [
    { icon: <DropIcon className="w-4 h-4" />, label: "Process", value: product.process },
    { icon: <LeafIcon className="w-4 h-4" />, label: "Variety", value: product.variety },
    { icon: <MountainIcon className="w-4 h-4" />, label: "Altitude", value: product.altitude },
    { icon: <ClockIcon className="w-4 h-4" />, label: "Harvest", value: product.harvest },
  ];

  return (
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6">
      <div className="absolute inset-0 bg-espresso/65 overlay-in" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} details`}
        className="modal-in relative w-full sm:max-w-3xl max-h-[92dvh] overflow-y-auto thin-scroll rounded-t-[24px] sm:rounded-[24px] bg-paper border border-line shadow-lift"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 grid place-items-center rounded-full bg-cream border border-line text-bark hover:text-ink hover:border-ink hover:rotate-90 transition-all duration-300"
          aria-label="Close details"
        >
          <XIcon className="w-4 h-4" />
        </button>

        <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          {/* stage */}
          <div
            className="relative p-8 pt-12 md:pt-14 flex flex-col items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-line/70"
            style={{ backgroundColor: `${product.bagColor}26` }}
          >
            <div
              className="absolute inset-0 opacity-[0.05] pointer-events-none"
              style={{ backgroundImage: "repeating-linear-gradient(-45deg, #26180f 0 2px, transparent 2px 14px)" }}
              aria-hidden
            />
            <span className="stamp-in absolute top-6 left-6 rounded-full border-2 border-dashed px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase" style={{ borderColor: product.bagDark, color: product.bagDark }}>
              {product.lot}
            </span>
            <CoffeeBag product={product} className="relative w-44 sm:w-52 drop-shadow-xl" />
            <p className="relative mt-5 font-mono text-[10px] tracking-[0.18em] uppercase text-bark/80 flex items-center gap-2">
              <TruckIcon className="w-4 h-4" />
              Roasted this Monday · in stock
            </p>
          </div>

          {/* info */}
          <div className="p-6 sm:p-8">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-copper-deep">
              {CATEGORY_LABEL[product.category]} · {product.roastLabel} roast
            </p>
            <h2 className="mt-2 font-display font-black text-3xl sm:text-4xl tracking-tight leading-tight">
              {product.name}
            </h2>
            <p className="mt-1 text-sm font-semibold text-cocoa">
              {product.origin} — {product.region}
            </p>

            <ul className="mt-4 flex flex-wrap gap-1.5">
              {product.notes.map((n) => (
                <li key={n} className="rounded-full bg-sand border border-line/70 px-3 py-1 text-xs font-bold text-bark">
                  {n}
                </li>
              ))}
            </ul>

            <p className="mt-4 text-sm leading-relaxed text-bark">{product.description}</p>

            {/* specs */}
            <dl className="mt-5 grid grid-cols-2 gap-2.5">
              {specs.map((s) => (
                <div key={s.label} className="flex items-start gap-2.5 rounded-xl bg-cream border border-line/70 px-3 py-2.5">
                  <span className="mt-0.5 text-copper">{s.icon}</span>
                  <div className="min-w-0">
                    <dt className="font-mono text-[8.5px] tracking-[0.18em] uppercase text-cocoa">{s.label}</dt>
                    <dd className="text-[12.5px] font-bold leading-snug truncate" title={s.value}>{s.value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            {/* brew guide */}
            <div className="mt-5 rounded-xl bg-cream border border-line/70 p-4">
              <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-cocoa mb-3">Roaster's brew guide</p>
              <div className="space-y-2.5">
                <BrewBar label="Filter / pour-over" value={product.brew.filter} delay={100} />
                <BrewBar label="Espresso" value={product.brew.espresso} delay={220} />
                <BrewBar label="Cold brew" value={product.brew.cold} delay={340} />
              </div>
            </div>

            {/* weight */}
            <div className="mt-5">
              <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-cocoa mb-2">Bag size</p>
              <div className="grid grid-cols-2 gap-2">
                {WEIGHTS.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setWeight(w.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-all duration-200 active:scale-[0.97] ${
                      weight === w.id
                        ? "border-ink bg-ink text-cream shadow-card"
                        : "border-line bg-cream hover:border-copper"
                    }`}
                    aria-pressed={weight === w.id}
                  >
                    <span className="block font-bold text-sm">{w.label}</span>
                    <span className={`block text-xs font-mono ${weight === w.id ? "text-cream/75" : "text-cocoa"}`}>
                      {fmt(unitPrice(product, w.id))}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* grind */}
            <div className="mt-4">
              <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-cocoa mb-2">Grind · free, ground to order</p>
              <div className="flex flex-wrap gap-2">
                {GRINDS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGrind(g.id)}
                    className={`rounded-full border px-4 h-9 text-sm font-bold transition-all duration-200 active:scale-95 ${
                      grind === g.id
                        ? "border-copper bg-copper text-cream"
                        : "border-line bg-cream text-bark hover:border-copper hover:text-copper-deep"
                    }`}
                    aria-pressed={grind === g.id}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* qty + add */}
            <div className="mt-6 flex items-stretch gap-3">
              <div className="flex items-center rounded-full border border-line bg-cream">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-11 grid place-items-center text-bark hover:text-copper transition-colors disabled:opacity-35"
                  disabled={qty <= 1}
                  aria-label="Decrease quantity"
                >
                  <MinusIcon className="w-4 h-4" />
                </button>
                <span className="w-7 text-center font-display font-bold text-lg" aria-live="polite">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(12, q + 1))}
                  className="w-10 h-11 grid place-items-center text-bark hover:text-copper transition-colors"
                  aria-label="Increase quantity"
                >
                  <PlusIcon className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className={`flex-1 h-11 rounded-full text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.97] ${
                  added ? "bg-moss text-cream" : "bg-ink text-cream hover:bg-copper"
                }`}
              >
                {added ? (
                  <>
                    <CheckIcon className="w-4 h-4" /> Added to cart
                  </>
                ) : (
                  <>Add {qty} × {weight} — {fmt(total)}</>
                )}
              </button>
            </div>

            <p className="mt-3 font-mono text-[9.5px] tracking-[0.14em] uppercase text-cocoa">
              {fmt(price)} per bag · free shipping over $40
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
