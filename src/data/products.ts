export type Category = "single-origin" | "blend" | "decaf";
export type Weight = "250g" | "1kg";
export type Grind = "whole" | "filter" | "espresso";

export interface Product {
  id: string;
  lot: string;
  name: string;
  category: Category;
  origin: string;
  region: string;
  process: string;
  variety: string;
  altitude: string;
  harvest: string;
  roast: 1 | 2 | 3 | 4 | 5;
  roastLabel: string;
  notes: [string, string, string];
  description: string;
  price: number; // per 250 g
  bagColor: string;
  bagDark: string;
  bagInk: string;
  brew: { filter: number; espresso: number; cold: number };
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "dawn-patrol",
    lot: "Lot 014",
    name: "Dawn Patrol",
    category: "single-origin",
    origin: "Ethiopia",
    region: "Guji Highlands",
    process: "Washed",
    variety: "Heirloom 74158",
    altitude: "1,900–2,150 m",
    harvest: "Nov – Jan",
    roast: 2,
    roastLabel: "Light",
    notes: ["Bergamot", "Apricot", "Honeysuckle"],
    description:
      "A sunrise in a cup. Grown by the Hambela Buku cooperative and rested for ten days before roasting, this heirloom lot opens with a bergamot lift before settling into stone fruit and a long, tea-like finish.",
    price: 21,
    bagColor: "#e0a43b",
    bagDark: "#b57f22",
    bagInk: "#3a2410",
    brew: { filter: 95, espresso: 55, cold: 70 },
  },
  {
    id: "velvet-hammer",
    lot: "Lot 022",
    name: "Velvet Hammer",
    category: "single-origin",
    origin: "Colombia",
    region: "Huila · Finca El Paraíso",
    process: "Washed",
    variety: "Caturra",
    altitude: "1,650–1,800 m",
    harvest: "Oct – Dec",
    roast: 3,
    roastLabel: "Medium",
    notes: ["Caramel", "Red Plum", "Cacao Nib"],
    description:
      "Soft on the way in, heavy on the way out. A syrupy Caturra from the Wilton Benitez estate with a caramel core, a flash of red plum acidity and a clean cacao finish that lingers.",
    price: 19,
    bagColor: "#47593f",
    bagDark: "#33402d",
    bagInk: "#202a1c",
    brew: { filter: 80, espresso: 85, cold: 60 },
  },
  {
    id: "night-shift",
    lot: "Lot 008",
    name: "Night Shift",
    category: "blend",
    origin: "Brazil & Sumatra",
    region: "Cerrado · Lintong",
    process: "Natural & wet-hulled",
    variety: "Mundo Novo · Sigararutang",
    altitude: "1,100–1,500 m",
    harvest: "Year-round",
    roast: 5,
    roastLabel: "Dark",
    notes: ["Dark Chocolate", "Toasted Hazelnut", "Molasses"],
    description:
      "Our late-night workhorse. Built for milk and built to cut through — a punchy Brazil natural anchored by an earthy Sumatra. Roasted to the edge of second crack and no further.",
    price: 18,
    bagColor: "#33231b",
    bagDark: "#221610",
    bagInk: "#170e09",
    brew: { filter: 40, espresso: 95, cold: 75 },
  },
  {
    id: "paper-lantern",
    lot: "Lot 031",
    name: "Paper Lantern",
    category: "single-origin",
    origin: "Kenya",
    region: "Nyeri · AA",
    process: "Washed, double-fermented",
    variety: "SL28 & SL34",
    altitude: "1,700–1,900 m",
    harvest: "Nov – Jan",
    roast: 2,
    roastLabel: "Light",
    notes: ["Blackcurrant", "Grapefruit", "Demerara"],
    description:
      "Glowing, juicy, unapologetic. A double-fermented AA from the Othaya wet mill — blackcurrant up front, grapefruit pith in the middle, and a raw-sugar sweetness that carries the whole cup.",
    price: 22,
    bagColor: "#a84a52",
    bagDark: "#83363e",
    bagInk: "#471d22",
    brew: { filter: 92, espresso: 60, cold: 80 },
    featured: true,
  },
  {
    id: "hearth",
    lot: "Lot 011",
    name: "Hearth",
    category: "blend",
    origin: "Honduras & Peru",
    region: "Marcala · Cajamarca",
    process: "Washed & honey",
    variety: "Catuaí · Bourbon",
    altitude: "1,400–1,700 m",
    harvest: "Apr – Jul",
    roast: 4,
    roastLabel: "Medium-dark",
    notes: ["Milk Chocolate", "Marzipan", "Date"],
    description:
      "The house espresso and the Sunday-morning pot. A honey-processed Peru rounded out with a classic Marcala — comforting, nutty, and sweet enough to drink black all day.",
    price: 17,
    bagColor: "#c9905c",
    bagDark: "#a06c3e",
    bagInk: "#4a2f17",
    brew: { filter: 65, espresso: 90, cold: 55 },
  },
  {
    id: "moonless",
    lot: "Lot 019",
    name: "Moonless",
    category: "decaf",
    origin: "Colombia",
    region: "Cauca · Sugarcane E.A.",
    process: "Sugarcane decaffeination",
    variety: "Castillo",
    altitude: "1,500–1,800 m",
    harvest: "Mar – Jun",
    roast: 3,
    roastLabel: "Medium",
    notes: ["Toffee", "Orange Zest", "Almond Butter"],
    description:
      "Decaf that doesn't announce itself. Decaffeinated at source with sugarcane ethanol, so the toffee body and orange-zest top notes survive the trip. For the 11 p.m. cup you refuse to skip.",
    price: 19,
    bagColor: "#303c55",
    bagDark: "#232c3f",
    bagInk: "#141a26",
    brew: { filter: 75, espresso: 80, cold: 65 },
  },
];

export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All coffee" },
  { id: "single-origin", label: "Single origin" },
  { id: "blend", label: "Blends" },
  { id: "decaf", label: "Decaf" },
];

export const CATEGORY_LABEL: Record<Category, string> = {
  "single-origin": "Single origin",
  blend: "Blend",
  decaf: "Decaf",
};

export const WEIGHTS: { id: Weight; label: string; factor: number }[] = [
  { id: "250g", label: "250 g", factor: 1 },
  { id: "1kg", label: "1 kg", factor: 3.4 },
];

export const GRINDS: { id: Grind; label: string }[] = [
  { id: "whole", label: "Whole bean" },
  { id: "filter", label: "Filter grind" },
  { id: "espresso", label: "Espresso grind" },
];

export const FREE_SHIPPING_AT = 40;
export const SHIPPING_COST = 6;

export function unitPrice(p: Product, weight: Weight): number {
  const factor = WEIGHTS.find((w) => w.id === weight)!.factor;
  return Math.round(p.price * factor * 2) / 2;
}

export function fmt(n: number): string {
  return `$${n.toFixed(2)}`;
}

export const IMAGES = {
  roastery:
    "https://image.qwenlm.ai/generated-images/936200ac-70d8-4f17-af4a-6bc790383ecc/_result.png",
  beans:
    "https://image.qwenlm.ai/generated-images/ab408323-5135-4b2d-a63a-58267d6a60e4/_result.png",
};

export interface CartItem {
  key: string;
  productId: string;
  weight: Weight;
  grind: Grind;
  qty: number;
}

export function cartItemKey(productId: string, weight: Weight, grind: Grind) {
  return `${productId}|${weight}|${grind}`;
}
