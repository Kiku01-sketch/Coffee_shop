import { useEffect } from "react";
import {
  CartItem,
  FREE_SHIPPING_AT,
  GRINDS,
  Product,
  fmt,
  unitPrice,
} from "../data/products";
import CoffeeBag from "./CoffeeBag";
import { ArrowIcon, BagIcon, MinusIcon, PlusIcon, TrashIcon, TruckIcon, XIcon } from "./Icons";

export interface EnrichedItem {
  item: CartItem;
  product: Product;
  lineTotal: number;
}

export default function CartDrawer({
  items,
  subtotal,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
}: {
  items: EnrichedItem[];
  subtotal: number;
  onClose: () => void;
  onUpdateQty: (key: string, qty: number) => void;
  onRemove: (key: string) => void;
  onCheckout: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const remaining = Math.max(0, FREE_SHIPPING_AT - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_AT) * 100);
  const count = items.reduce((s, i) => s + i.item.qty, 0);

  return (
    <div className="fixed inset-0 z-[75]">
      <div className="absolute inset-0 bg-espresso/60 overlay-in" onClick={onClose} aria-hidden />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="drawer-in absolute right-0 top-0 h-full w-full max-w-md bg-paper border-l border-line shadow-lift flex flex-col"
      >
        {/* head */}
        <div className="flex items-center justify-between px-6 h-[72px] border-b border-line shrink-0">
          <h2 className="font-display font-black text-2xl tracking-tight">
            Your cart
            <span className="ml-2 align-middle font-mono text-[10px] tracking-[0.18em] text-cocoa uppercase">
              {count} {count === 1 ? "bag" : "bags"}
            </span>
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 grid place-items-center rounded-full border border-line text-bark hover:text-ink hover:border-ink hover:rotate-90 transition-all duration-300"
            aria-label="Close cart"
          >
            <XIcon className="w-4 h-4" />
          </button>
        </div>

        {/* free shipping meter */}
        <div className="px-6 py-4 border-b border-line/70 bg-cream/60 shrink-0">
          <p className="flex items-center gap-2 text-xs font-bold">
            <TruckIcon className="w-4 h-4 text-copper" />
            {remaining > 0 ? (
              <>
                You're <span className="text-copper-deep">{fmt(remaining)}</span> from free shipping
              </>
            ) : (
              <span className="text-moss">Free shipping unlocked — nice.</span>
            )}
          </p>
          <div className="mt-2 h-1.5 rounded-full bg-sand overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${remaining > 0 ? "bg-copper" : "bg-moss"}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* items */}
        {items.length === 0 ? (
          <div className="flex-1 grid place-items-center px-8 text-center">
            <div>
              <span className="inline-grid place-items-center w-16 h-16 rounded-full bg-sand text-cocoa">
                <BagIcon className="w-7 h-7" />
              </span>
              <h3 className="mt-4 font-display font-bold text-xl">Nothing brewing yet</h3>
              <p className="mt-1.5 text-sm text-cocoa">
                Your cart is empty. The shelf, however, is full.
              </p>
              <button
                onClick={() => {
                  onClose();
                  window.setTimeout(() => {
                    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }, 60);
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink text-cream px-6 py-3 text-sm font-bold hover:bg-copper transition-colors active:scale-95"
              >
                Browse the shelf <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <ul className="flex-1 overflow-y-auto thin-scroll divide-y divide-line/70 px-6">
            {items.map(({ item, product, lineTotal }) => {
              const grindLabel = GRINDS.find((g) => g.id === item.grind)!.label;
              return (
                <li key={item.key} className="py-4 flex gap-3.5 rise-in">
                  <div
                    className="shrink-0 w-[74px] h-[86px] rounded-xl grid place-items-center overflow-hidden border border-line/60"
                    style={{ backgroundColor: `${product.bagColor}26` }}
                  >
                    <CoffeeBag product={product} title={false} className="w-14 drop-shadow" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-display font-bold text-[15px] leading-tight truncate">{product.name}</p>
                        <p className="font-mono text-[9.5px] tracking-[0.1em] uppercase text-cocoa mt-0.5">
                          {item.weight} · {grindLabel}
                        </p>
                      </div>
                      <button
                        onClick={() => onRemove(item.key)}
                        className="shrink-0 text-cocoa hover:text-berry transition-colors p-1 -m-1"
                        aria-label={`Remove ${product.name} from cart`}
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-line bg-cream">
                        <button
                          onClick={() => onUpdateQty(item.key, item.qty - 1)}
                          className="w-8 h-8 grid place-items-center text-bark hover:text-copper transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <MinusIcon className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold" aria-live="polite">{item.qty}</span>
                        <button
                          onClick={() => onUpdateQty(item.key, item.qty + 1)}
                          className="w-8 h-8 grid place-items-center text-bark hover:text-copper transition-colors"
                          aria-label="Increase quantity"
                        >
                          <PlusIcon className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="font-display font-bold">{fmt(lineTotal)}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* footer */}
        {items.length > 0 && (
          <div className="border-t border-line px-6 py-5 bg-cream/60 shrink-0">
            <div className="flex items-center justify-between text-sm">
              <span className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-cocoa">Subtotal</span>
              <span className="font-display font-black text-2xl">{fmt(subtotal)}</span>
            </div>
            <p className="mt-1 text-[11px] text-cocoa">
              Shipping {remaining > 0 ? `calculated next — ${fmt(6)} flat, free over $40` : "is on us — enjoy"}.
            </p>
            <button
              onClick={onCheckout}
              className="mt-4 w-full h-12 rounded-full bg-ink text-cream font-extrabold text-sm inline-flex items-center justify-center gap-2.5 hover:bg-copper transition-colors duration-300 active:scale-[0.98]"
            >
              Checkout <ArrowIcon className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="mt-2.5 w-full text-center text-xs font-bold text-cocoa hover:text-ink transition-colors"
            >
              or keep browsing
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
