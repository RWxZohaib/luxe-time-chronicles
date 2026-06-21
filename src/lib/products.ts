import w1 from "@/assets/watch-1.jpg";
import w2 from "@/assets/watch-2.jpg";
import w3 from "@/assets/watch-3.jpg";
import w4 from "@/assets/watch-4.jpg";
import w5 from "@/assets/watch-5.jpg";
import w6 from "@/assets/watch-6.jpg";
import w7 from "@/assets/watch-7.jpg";
import w8 from "@/assets/watch-8.jpg";

export type Category =
  | "luxury"
  | "smart"
  | "sports"
  | "digital"
  | "analog"
  | "mens"
  | "womens"
  | "limited";

export interface Product {
  id: string;
  brand: string;
  title: string;
  price: number;
  oldPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: Category[];
  badge?: "new" | "sale" | "limited" | "best";
  description: string;
  specs: Record<string, string>;
}

export const CATEGORIES: { id: Category; name: string; blurb: string }[] = [
  { id: "luxury", name: "Luxury Watches", blurb: "Heirloom craftsmanship" },
  { id: "smart", name: "Smart Watches", blurb: "Connected precision" },
  { id: "sports", name: "Sports Watches", blurb: "Engineered for performance" },
  { id: "digital", name: "Digital Watches", blurb: "Modern minimalism" },
  { id: "analog", name: "Analog Watches", blurb: "Timeless mechanics" },
  { id: "mens", name: "Men's Watches", blurb: "Refined statements" },
  { id: "womens", name: "Women's Watches", blurb: "Elegant silhouettes" },
  { id: "limited", name: "Limited Edition", blurb: "Numbered & rare" },
];

export const PRODUCTS: Product[] = [
  {
    id: "aureum-chrono",
    brand: "Lunago",
    title: "Aureum Chrono 41",
    price: 4280,
    oldPrice: 4980,
    image: w1,
    rating: 4.9,
    reviews: 214,
    category: ["luxury", "analog", "mens"],
    badge: "best",
    description:
      "A flagship gold-cased chronograph with a sun-brushed onyx dial. Powered by an in-house automatic movement with 72-hour reserve.",
    specs: {
      Movement: "Automatic — Cal. LG-3120",
      Case: "18k Gold, 41mm",
      Crystal: "Sapphire, anti-reflective",
      "Water Resistance": "100m",
      "Power Reserve": "72 hours",
    },
  },
  {
    id: "marin-blue",
    brand: "Halberd",
    title: "Marin Submariner Blue",
    price: 6790,
    image: w2,
    rating: 4.8,
    reviews: 178,
    category: ["luxury", "sports", "mens", "analog"],
    badge: "new",
    description:
      "A professional diver's watch with a ceramic bezel, lume-filled indices, and unidirectional rotating ring rated to 300m.",
    specs: {
      Movement: "Automatic — H-2824",
      Case: "Stainless Steel, 40mm",
      Crystal: "Domed sapphire",
      "Water Resistance": "300m",
      "Power Reserve": "48 hours",
    },
  },
  {
    id: "orbit-pulse",
    brand: "Northwave",
    title: "Orbit Pulse Smart",
    price: 489,
    oldPrice: 599,
    image: w3,
    rating: 4.6,
    reviews: 932,
    category: ["smart", "sports", "digital"],
    badge: "sale",
    description:
      "An always-on AMOLED smartwatch with health-grade sensors, 14-day battery and built-in dual-band GPS.",
    specs: {
      Display: "1.43\" AMOLED, 466×466",
      Battery: "14 days typical",
      Sensors: "HR, SpO2, ECG, Skin temp",
      "Water Resistance": "5 ATM",
      Connectivity: "GPS, NFC, BT 5.3",
    },
  },
  {
    id: "rosea-diamond",
    brand: "Atelier Vire",
    title: "Rosea Diamond 32",
    price: 3290,
    image: w4,
    rating: 4.9,
    reviews: 86,
    category: ["luxury", "womens", "analog"],
    badge: "new",
    description:
      "Rose-gold case set with 64 diamonds around a hand-cut mother-of-pearl dial. A jewel for the wrist.",
    specs: {
      Movement: "Swiss Quartz",
      Case: "Rose gold plated, 32mm",
      Dial: "Mother-of-pearl",
      Stones: "64 diamonds (0.78ct)",
      "Water Resistance": "30m",
    },
  },
  {
    id: "noir-carbon",
    brand: "Halberd",
    title: "Noir Carbon Chrono",
    price: 1890,
    oldPrice: 2290,
    image: w5,
    rating: 4.7,
    reviews: 261,
    category: ["sports", "mens", "analog"],
    badge: "sale",
    description:
      "Stealth-coated chronograph in DLC-finished steel with a tachymeter scale and screw-down pushers.",
    specs: {
      Movement: "Automatic — H-7750",
      Case: "DLC Steel, 44mm",
      Crystal: "Sapphire",
      "Water Resistance": "200m",
      "Power Reserve": "60 hours",
    },
  },
  {
    id: "heritage-roman",
    brand: "Lunago",
    title: "Heritage Roman 38",
    price: 980,
    image: w6,
    rating: 4.5,
    reviews: 142,
    category: ["analog", "mens", "luxury"],
    description:
      "A dress watch in the classical idiom: gilt case, hand-finished Roman numerals and aged leather strap.",
    specs: {
      Movement: "Automatic — LG-200",
      Case: "Gold PVD Steel, 38mm",
      Strap: "Italian leather",
      "Water Resistance": "50m",
      "Power Reserve": "40 hours",
    },
  },
  {
    id: "alpha-digital",
    brand: "Northwave",
    title: "Alpha Digital Tactical",
    price: 219,
    image: w7,
    rating: 4.4,
    reviews: 504,
    category: ["digital", "sports", "mens"],
    badge: "best",
    description:
      "Rugged ana-digi field watch with shock-resistant resin case, world time and 200m water resistance.",
    specs: {
      Display: "Ana-digi LCD",
      Case: "Resin / Steel, 48mm",
      Battery: "10 years",
      "Water Resistance": "200m",
      Features: "World time, alarms, stopwatch",
    },
  },
  {
    id: "skeleton-tourbillon",
    brand: "Atelier Vire",
    title: "Skeleton Tourbillon No.07",
    price: 24500,
    image: w8,
    rating: 5,
    reviews: 12,
    category: ["limited", "luxury", "mens", "analog"],
    badge: "limited",
    description:
      "A numbered limited edition of 50. Flying tourbillon, hand-engraved bridges, fully skeletonised in 18k rose gold.",
    specs: {
      Movement: "Flying tourbillon, manual",
      Case: "18k Rose Gold, 42mm",
      Crystal: "Sapphire front & back",
      Edition: "50 pieces worldwide",
      "Power Reserve": "100 hours",
    },
  },
];

export const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
export const productsByCategory = (cat: Category) =>
  PRODUCTS.filter((p) => p.category.includes(cat));
