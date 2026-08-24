import { CheckIcon, XIcon } from "./Icons";

export interface ToastData {
  id: number;
  title: string;
  sub: string;
}

export default function Toast({
  toasts,
  onViewCart,
  onDismiss,
}: {
  toasts: ToastData[];
  onViewCart: () => void;
  onDismiss: (id: number) => void;
}) {
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-[90] flex flex-col gap-2.5 w-[calc(100vw-2rem)] max-w-sm pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className="pointer-events-auto rise-in flex items-center gap-3 rounded-2xl bg-espresso text-cream pl-3.5 pr-2.5 py-3 shadow-lift border border-cream/10"
        >
          <span className="shrink-0 grid place-items-center w-8 h-8 rounded-full bg-moss text-cream">
            <CheckIcon className="w-4 h-4" strokeWidth={2.2} />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-extrabold leading-tight truncate">{t.title}</p>
            <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-cream/60 truncate">{t.sub}</p>
          </div>
          <button
            onClick={onViewCart}
            className="shrink-0 rounded-full bg-ember text-espresso px-3.5 h-8 text-xs font-extrabold hover:bg-copper hover:text-cream transition-colors active:scale-95"
          >
            View cart
          </button>
          <button
            onClick={() => onDismiss(t.id)}
            className="shrink-0 w-7 h-7 grid place-items-center text-cream/50 hover:text-cream transition-colors"
            aria-label="Dismiss notification"
          >
            <XIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
