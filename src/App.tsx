import { useEffect, useMemo, useRef, useState } from "react";
import {
  CATEGORY_LABEL,
  CartItem,
  Category,
  GRINDS,
  Grind,
  Product,
  PRODUCTS,
  Weight,
  cartItemKey,
  unitPrice,
} from "./data/products";
import useLocalStorage from "./hooks/useLocalStorage";
import Header from "./components/Header";
import Ticker from "./components/Ticker";
import Hero from "./components/Hero";
import Shop from "./components/Shop";
import Roastery from "./components/Roastery";
import Footer from "./components/Footer";
import ProductModal from "./components/ProductModal";
import CartDrawer, { EnrichedItem } from "./components/CartDrawer";
import Checkout from "./components/Checkout";
import Toast, { ToastData } from "./components/Toast";

type Sort = "featured" | "price-asc" | "price-desc" | "roast";

export default function App() {
  const [cart, setCart] = useLocalStorage<CartItem[]>("eo-cart-v1", []);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [sort, setSort] = useState<Sort>("featured");
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const toastId = useRef(0);

  /* ---------- toasts ---------- */
  const pushToast = (title: string, sub: string) => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-2), { id, title, sub }]);
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 3200);
  };

  /* ---------- cart ---------- */
  const enriched: EnrichedItem[] = useMemo(
    () =>
      cart
        .map((item) => {
          const product = PRODUCTS.find((p) => p.id === item.productId);
          if (!product) return null;
          return { item, product, lineTotal: unitPrice(product, item.weight) * item.qty };
        })
        .filter((x): x is EnrichedItem => x !== null),
    [cart]
  );

  const subtotal = enriched.reduce((s, e) => s + e.lineTotal, 0);
  const cartCount = enriched.reduce((s, e) => s + e.item.qty, 0);

  const addToCart = (product: Product, weight: Weight = "250g", grind: Grind = "whole", qty = 1) => {
    const key = cartItemKey(product.id, weight, grind);
    setCart((c) => {
      const existing = c.find((i) => i.key === key);
      if (existing) {
        return c.map((i) => (i.key === key ? { ...i, qty: Math.min(12, i.qty + qty) } : i));
      }
      return [...c, { key, productId: product.id, weight, grind, qty }];
    });
    const grindLabel = GRINDS.find((g) => g.id === grind)!.label;
    pushToast(
      `${qty} × ${product.name} added`,
      `${weight} · ${grindLabel}`
    );
  };

  const updateQty = (key: string, qty: number) => {
    if (qty < 1) {
      setCart((c) => c.filter((i) => i.key !== key));
      return;
    }
    setCart((c) => c.map((i) => (i.key === key ? { ...i, qty: Math.min(12, qty) } : i)));
  };

  const removeItem = (key: string) => setCart((c) => c.filter((i) => i.key !== key));

  const completeOrder = () => {
    setCart([]);
    setCheckoutOpen(false);
    setCartOpen(false);
    pushToast("Order placed", "See you Monday — first crack");
  };

  /* ---------- filtering ---------- */
  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      const hay = [
        p.name,
        p.origin,
        p.region,
        p.process,
        p.variety,
        p.roastLabel,
        CATEGORY_LABEL[p.category],
        ...p.notes,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "roast":
        list = [...list].sort((a, b) => a.roast - b.roast);
        break;
    }
    return list;
  }, [search, category, sort]);

  /* ---------- overlay scroll lock ---------- */
  const overlayOpen = cartOpen || checkoutOpen || selectedId !== null;
  useEffect(() => {
    document.body.style.overflow = overlayOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [overlayOpen]);

  const selected = selectedId ? PRODUCTS.find((p) => p.id === selectedId) ?? null : null;

  const shopCategory = (c: Category | "all") => {
    setCategory(c);
    setSearch("");
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <a
        href="#shop"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:text-cream focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold"
      >
        Skip to the shelf
      </a>
      <div className="grain-overlay" aria-hidden />

      <Header
        search={search}
        setSearch={setSearch}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />
      <Ticker />

      <main className="flex-1">
        <Hero onOpenProduct={setSelectedId} />
        <Shop
          products={visible}
          total={PRODUCTS.length}
          search={search}
          onClearSearch={() => setSearch("")}
          category={category}
          onCategory={setCategory}
          sort={sort}
          onSort={setSort}
          onAdd={(p) => addToCart(p)}
          onOpen={setSelectedId}
        />
        <Roastery />
      </main>

      <Footer onShopCategory={shopCategory} />

      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelectedId(null)}
          onAdd={(p, w, g, q) => addToCart(p, w, g, q)}
        />
      )}

      {cartOpen && (
        <CartDrawer
          items={enriched}
          subtotal={subtotal}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeItem}
          onCheckout={() => {
            setCartOpen(false);
            setCheckoutOpen(true);
          }}
        />
      )}

      {checkoutOpen && (
        <Checkout
          items={enriched}
          subtotal={subtotal}
          onClose={() => setCheckoutOpen(false)}
          onComplete={completeOrder}
        />
      )}

      <Toast
        toasts={toasts}
        onViewCart={() => setCartOpen(true)}
        onDismiss={(id) => setToasts((t) => t.filter((x) => x.id !== id))}
      />
    </div>
  );
}
