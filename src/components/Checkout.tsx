import { FormEvent, useEffect, useRef, useState } from "react";
import { FREE_SHIPPING_AT, SHIPPING_COST, fmt } from "../data/products";
import { EnrichedItem } from "./CartDrawer";
import { CardIcon, CheckIcon, FlameIcon, LockIcon, SpinnerIcon, XIcon } from "./Icons";

type Step = "details" | "payment" | "processing" | "done";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block font-mono text-[9px] tracking-[0.18em] uppercase text-cocoa mb-1.5">{label}</span>
      {children}
      {error && <span className="block mt-1 text-[11px] font-bold text-berry">{error}</span>}
    </label>
  );
}

const inputCls = (err?: string) =>
  `w-full rounded-xl border bg-cream px-3.5 py-2.5 text-sm font-semibold placeholder:text-cocoa/50 placeholder:font-normal transition-colors focus:outline-none ${
    err ? "border-berry" : "border-line focus:border-copper"
  }`;

function StepDot({ n, label, state }: { n: number; label: string; state: "done" | "current" | "next" }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`w-6 h-6 grid place-items-center rounded-full text-[11px] font-extrabold transition-colors ${
          state === "done"
            ? "bg-copper text-cream"
            : state === "current"
            ? "bg-ink text-cream"
            : "border border-line text-cocoa"
        }`}
      >
        {state === "done" ? <CheckIcon className="w-3 h-3" strokeWidth={2.5} /> : n}
      </span>
      <span className={`text-xs font-bold hidden sm:block ${state === "next" ? "text-cocoa" : "text-ink"}`}>{label}</span>
    </div>
  );
}

export default function Checkout({
  items,
  subtotal,
  onClose,
  onComplete,
}: {
  items: EnrichedItem[];
  subtotal: number;
  onClose: () => void;
  onComplete: () => void;
}) {
  const [step, setStep] = useState<Step>("details");
  const [orderId, setOrderId] = useState("");
  const timerRef = useRef<number | null>(null);

  const [form, setForm] = useState({
    email: "",
    first: "",
    last: "",
    address: "",
    city: "",
    zip: "",
    country: "United States",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const shipping = subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;
  const count = items.reduce((s, i) => s + i.item.qty, 0);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && step !== "processing") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, step]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const validateDetails = () => {
    const e: Record<string, string> = {};
    if (!EMAIL_RE.test(form.email)) e.email = "Enter a valid email";
    if (!form.first.trim()) e.first = "Required";
    if (!form.last.trim()) e.last = "Required";
    if (!form.address.trim()) e.address = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (form.zip.trim().length < 3) e.zip = "Invalid";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validatePayment = () => {
    const e: Record<string, string> = {};
    if (!form.cardName.trim()) e.cardName = "Required";
    if (form.cardNumber.replace(/\s/g, "").length < 16) e.cardNumber = "Enter a valid card number";
    const m = form.expiry.match(/^(\d{2})\/(\d{2})$/);
    if (!m || Number(m[1]) < 1 || Number(m[1]) > 12) e.expiry = "MM/YY";
    if (!/^\d{3,4}$/.test(form.cvc)) e.cvc = "3–4 digits";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const formatCard = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");

  const formatExpiry = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const submitDetails = (ev: FormEvent) => {
    ev.preventDefault();
    if (validateDetails()) setStep("payment");
  };

  const submitPayment = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validatePayment()) return;
    setStep("processing");
    setOrderId(`EO-${Math.floor(1000 + Math.random() * 9000)}`);
    timerRef.current = window.setTimeout(() => setStep("done"), 1900);
  };

  const steps: { id: Step; n: number; label: string }[] = [
    { id: "details", n: 1, label: "Shipping" },
    { id: "payment", n: 2, label: "Payment" },
    { id: "done", n: 3, label: "Confirmed" },
  ];
  const currentIdx = step === "processing" ? 1 : steps.findIndex((s) => s.id === step);

  return (
    <div className="fixed inset-0 z-[85] flex items-end sm:items-center justify-center p-0 sm:p-6">
      <div className="absolute inset-0 bg-espresso/70 overlay-in" onClick={() => step !== "processing" && onClose()} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Checkout"
        className="modal-in relative w-full sm:max-w-4xl max-h-[94dvh] overflow-y-auto thin-scroll rounded-t-[24px] sm:rounded-[24px] bg-paper border border-line shadow-lift grid lg:grid-cols-[0.95fr_1.05fr]"
      >
        {/* order summary */}
        <div className="relative bg-espresso text-cream p-6 sm:p-8 overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{ backgroundImage: "repeating-linear-gradient(-45deg, #faf5e9 0 2px, transparent 2px 12px)" }}
            aria-hidden
          />
          <p className="relative font-mono text-[10px] tracking-[0.22em] uppercase text-cream/60">Order summary</p>
          <h2 className="relative mt-2 font-display font-black text-2xl tracking-tight">
            {count} {count === 1 ? "bag" : "bags"} of the good stuff
          </h2>

          <ul className="relative mt-6 space-y-3 max-h-44 overflow-y-auto thin-scroll pr-1">
            {items.map(({ item, product, lineTotal }) => (
              <li key={item.key} className="flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="shrink-0 w-6 h-6 rounded-md grid place-items-center font-mono text-[10px] font-bold" style={{ backgroundColor: product.bagColor, color: "#faf5e9" }}>
                    {item.qty}
                  </span>
                  <span className="truncate font-semibold">
                    {product.name}
                    <span className="block text-[10px] font-mono text-cream/50 uppercase tracking-wider">
                      {item.weight} · {item.grind === "whole" ? "Whole bean" : item.grind}
                    </span>
                  </span>
                </span>
                <span className="font-mono text-xs text-cream/85 shrink-0">{fmt(lineTotal)}</span>
              </li>
            ))}
          </ul>

          <dl className="relative mt-6 pt-5 border-t border-cream/15 space-y-2 text-sm">
            <div className="flex justify-between text-cream/75">
              <dt>Subtotal</dt>
              <dd className="font-mono">{fmt(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-cream/75">
              <dt>Shipping</dt>
              <dd className="font-mono">{shipping === 0 ? "Free" : fmt(shipping)}</dd>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-cream/15">
              <dt className="font-bold">Total</dt>
              <dd className="font-display font-black text-3xl text-ember">{fmt(total)}</dd>
            </div>
          </dl>

          <p className="relative mt-6 flex items-start gap-2 text-[11px] leading-relaxed text-cream/55">
            <LockIcon className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            Simulated checkout — nothing is charged and no data leaves your browser.
          </p>
        </div>

        {/* flow */}
        <div className="relative p-6 sm:p-8">
          <button
            onClick={onClose}
            disabled={step === "processing"}
            className="absolute top-4 right-4 w-9 h-9 grid place-items-center rounded-full border border-line text-bark hover:text-ink hover:border-ink hover:rotate-90 transition-all duration-300 disabled:opacity-40"
            aria-label="Close checkout"
          >
            <XIcon className="w-4 h-4" />
          </button>

          {/* stepper */}
          <div className="flex items-center gap-3 pr-12">
            {steps.map((s, i) => (
              <div key={s.id} className="flex items-center gap-3">
                {i > 0 && <span className={`w-6 sm:w-10 h-px ${i <= currentIdx ? "bg-copper" : "bg-line"}`} aria-hidden />}
                <StepDot n={s.n} label={s.label} state={i < currentIdx || step === "done" ? "done" : i === currentIdx ? "current" : "next"} />
              </div>
            ))}
          </div>

          {step === "details" && (
            <form onSubmit={submitDetails} className="mt-6 space-y-4 rise-in" noValidate>
              <Field label="Email" error={errors.email}>
                <input className={inputCls(errors.email)} type="email" placeholder="you@example.com" value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="First name" error={errors.first}>
                  <input className={inputCls(errors.first)} placeholder="Jo" value={form.first} onChange={(e) => set("first", e.target.value)} autoComplete="given-name" />
                </Field>
                <Field label="Last name" error={errors.last}>
                  <input className={inputCls(errors.last)} placeholder="Marchetti" value={form.last} onChange={(e) => set("last", e.target.value)} autoComplete="family-name" />
                </Field>
              </div>
              <Field label="Street address" error={errors.address}>
                <input className={inputCls(errors.address)} placeholder="514 NW Flanders St" value={form.address} onChange={(e) => set("address", e.target.value)} autoComplete="street-address" />
              </Field>
              <div className="grid grid-cols-[1.2fr_0.8fr] gap-3">
                <Field label="City" error={errors.city}>
                  <input className={inputCls(errors.city)} placeholder="Portland" value={form.city} onChange={(e) => set("city", e.target.value)} />
                </Field>
                <Field label="ZIP" error={errors.zip}>
                  <input className={inputCls(errors.zip)} placeholder="97209" value={form.zip} onChange={(e) => set("zip", e.target.value)} autoComplete="postal-code" />
                </Field>
              </div>
              <Field label="Country">
                <select className={`${inputCls()} cursor-pointer`} value={form.country} onChange={(e) => set("country", e.target.value)}>
                  {["United States", "Canada", "United Kingdom", "Germany", "Japan", "Australia"].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <button type="submit" className="w-full h-12 rounded-full bg-ink text-cream font-extrabold text-sm hover:bg-copper transition-colors active:scale-[0.98]">
                Continue to payment
              </button>
            </form>
          )}

          {step === "payment" && (
            <form onSubmit={submitPayment} className="mt-6 space-y-4 rise-in" noValidate>
              <div className="flex items-center gap-2.5 rounded-xl bg-sand/70 border border-line px-3.5 py-2.5 text-xs font-bold text-bark">
                <CardIcon className="w-4 h-4 text-copper" />
                Demo card: any 16 digits, any future date, any CVC.
              </div>
              <Field label="Name on card" error={errors.cardName}>
                <input className={inputCls(errors.cardName)} placeholder="JO MARCHETTI" value={form.cardName} onChange={(e) => set("cardName", e.target.value)} />
              </Field>
              <Field label="Card number" error={errors.cardNumber}>
                <input
                  className={`${inputCls(errors.cardNumber)} font-mono tracking-wide`}
                  inputMode="numeric"
                  placeholder="4242 4242 4242 4242"
                  value={form.cardNumber}
                  onChange={(e) => set("cardNumber", formatCard(e.target.value))}
                />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Expiry" error={errors.expiry}>
                  <input
                    className={`${inputCls(errors.expiry)} font-mono`}
                    inputMode="numeric"
                    placeholder="08/28"
                    value={form.expiry}
                    onChange={(e) => set("expiry", formatExpiry(e.target.value))}
                  />
                </Field>
                <Field label="CVC" error={errors.cvc}>
                  <input
                    className={`${inputCls(errors.cvc)} font-mono`}
                    inputMode="numeric"
                    placeholder="123"
                    value={form.cvc}
                    onChange={(e) => set("cvc", e.target.value.replace(/\D/g, "").slice(0, 4))}
                  />
                </Field>
              </div>
              <button type="submit" className="w-full h-12 rounded-full bg-ink text-cream font-extrabold text-sm inline-flex items-center justify-center gap-2 hover:bg-copper transition-colors active:scale-[0.98]">
                <LockIcon className="w-4 h-4" /> Pay {fmt(total)}
              </button>
              <button type="button" onClick={() => setStep("details")} className="w-full text-center text-xs font-bold text-cocoa hover:text-ink transition-colors">
                ← Back to shipping
              </button>
            </form>
          )}

          {step === "processing" && (
            <div className="mt-16 text-center rise-in" aria-live="polite">
              <span className="inline-grid place-items-center w-16 h-16 rounded-full bg-sand text-copper">
                <SpinnerIcon className="w-7 h-7" />
              </span>
              <h3 className="mt-5 font-display font-bold text-2xl">Talking to the bank…</h3>
              <p className="mt-2 text-sm text-cocoa">Reserving your bags and pencilling them into Monday's roast log.</p>
            </div>
          )}

          {step === "done" && (
            <div className="mt-8 text-center rise-in" aria-live="polite">
              <span className="stamp-in inline-grid place-items-center w-20 h-20 rounded-full bg-moss text-cream">
                <CheckIcon className="w-9 h-9" strokeWidth={2.2} />
              </span>
              <h3 className="mt-5 font-display font-black text-3xl tracking-tight">Order confirmed</h3>
              <p className="mt-2 font-mono text-xs tracking-[0.2em] uppercase text-copper-deep">{orderId}</p>
              <p className="mt-4 text-sm text-bark max-w-xs mx-auto leading-relaxed">
                Your {count} {count === 1 ? "bag is" : "bags are"} pencilled into Monday's roast.
                A confirmation is on its way to <strong>{form.email || "your inbox"}</strong>.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sand/70 border border-line px-4 py-2.5 text-xs font-bold text-bark">
                <FlameIcon className="w-4 h-4 text-copper" />
                Roast day: Monday · ships within 24 h of the drum
              </div>
              <div className="mt-6">
                <button
                  onClick={onComplete}
                  className="inline-flex items-center gap-2 rounded-full bg-ink text-cream px-8 py-3.5 font-bold text-sm hover:bg-copper transition-colors active:scale-95"
                >
                  Back to the shop
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
