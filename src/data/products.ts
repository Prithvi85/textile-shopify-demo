export type Category =
  | "All"
  | "Apparel Fabrics"
  | "Home Furnishing"
  | "Silk & Festive";

export type FabricTexture =
  | "linen"
  | "silk"
  | "blockprint"
  | "jacquard"
  | "muslin"
  | "khadi"
  | "wool"
  | "indigo";

export interface Swatch {
  name: string;
  hex: string;
  secondaryHex: string;
}

export interface SizeOption {
  label: string;
  multiplier: number;
}

export interface Product {
  id: string;
  name: string;
  fabricType: string;
  category: Exclude<Category, "All">;
  gsmTag: string;
  weave: string;
  basePrice: number; // in INR
  badge?: string;
  description: string;
  careInstructions: string[];
  origin: string;
  width: string;
  texture: FabricTexture;
  swatches: Swatch[];
  sizes: SizeOption[];
}

export const CATEGORIES: Category[] = [
  "All",
  "Apparel Fabrics",
  "Home Furnishing",
  "Silk & Festive",
];

export const FREE_SHIPPING_THRESHOLD = 2499;

export const PRODUCTS: Product[] = [
  {
    id: "handloom-cotton-yardage",
    name: "Handloom Cotton Yardage",
    fabricType: "100% Unbleached Cotton",
    category: "Apparel Fabrics",
    gsmTag: "140 GSM • Plain Weave",
    weave: "Handwoven Plain Slub",
    basePrice: 890,
    badge: "Bestseller",
    description:
      "Breathable, softly slubbed cotton yardage woven on traditional pit looms. Ideal for relaxed shirts, summer dresses, and tailored kurtas that soften beautifully with every wash.",
    careInstructions: [
      "Gentle machine wash cold with mild liquid detergent",
      "Dry in shade to preserve natural fiber tone",
      "Warm steam iron on reverse while slightly damp",
    ],
    origin: "Bhuj, Gujarat",
    width: "44 inches (112 cm)",
    texture: "linen",
    swatches: [
      { name: "Raw Ivory", hex: "#EFECE6", secondaryHex: "#D6CFC2" },
      { name: "Terracotta Clay", hex: "#9A3412", secondaryHex: "#7C2D12" },
      { name: "Sage Leaf", hex: "#7F8E7D", secondaryHex: "#5F6F5D" },
      { name: "Charcoal", hex: "#35312F", secondaryHex: "#1C1917" },
    ],
    sizes: [
      { label: "1m", multiplier: 1 },
      { label: "2.5m", multiplier: 2.35 },
      { label: "5m", multiplier: 4.5 },
    ],
  },
  {
    id: "raw-mulberry-silk",
    name: "Raw Mulberry Silk",
    fabricType: "Pure Tussar-Mulberry Blend",
    category: "Silk & Festive",
    gsmTag: "110 GSM • Satin Slub",
    weave: "Handspun Raw Silk",
    basePrice: 1850,
    badge: "Limited Loom",
    description:
      "Luminous raw mulberry silk featuring a subtle organic sheen and structured drape. Crafted for heirloom sarees, festive jackets, and architectural blouses.",
    careInstructions: [
      "Dry clean recommended for first three washes",
      "Store wrapped in unbleached muslin cloth",
      "Low-heat iron with a pressing cloth",
    ],
    origin: "Mysuru, Karnataka",
    width: "45 inches (114 cm)",
    texture: "silk",
    swatches: [
      { name: "Champagne Gold", hex: "#C8A97E", secondaryHex: "#A68456" },
      { name: "Deep Rust", hex: "#8C3B24", secondaryHex: "#692817" },
      { name: "Midnight Plum", hex: "#4A2E39", secondaryHex: "#2F1B23" },
    ],
    sizes: [
      { label: "1m", multiplier: 1 },
      { label: "2.5m", multiplier: 2.4 },
      { label: "5m", multiplier: 4.65 },
    ],
  },
  {
    id: "block-printed-linen-throw",
    name: "Block-Printed Linen Throw",
    fabricType: "European Flax Linen",
    category: "Home Furnishing",
    gsmTag: "210 GSM • Hand Block",
    weave: "Basketweave with Tassels",
    basePrice: 2499,
    badge: "New Arrival",
    description:
      "Stone-washed flax linen throw stamped with carved teakwood blocks using low-impact botanical dyes. Generously sized for sofas, reading nooks, or layered bedding.",
    careInstructions: [
      "Cold gentle wash separately",
      "Avoid bleach or optical brighteners",
      "Line dry for relaxed natural texture",
    ],
    origin: "Jaipur, Rajasthan",
    width: "52 x 72 inches",
    texture: "blockprint",
    swatches: [
      { name: "Ochre & Ivory", hex: "#B45309", secondaryHex: "#EFE9DF" },
      { name: "Indigo & Stone", hex: "#2E4057", secondaryHex: "#E8E4DC" },
      { name: "Sienna Dusk", hex: "#9C4A3B", secondaryHex: "#EAE2DA" },
    ],
    sizes: [
      { label: "Standard", multiplier: 1 },
      { label: "King", multiplier: 1.45 },
    ],
  },
  {
    id: "jacquard-cushion-cover",
    name: "Jacquard Cushion Cover",
    fabricType: "Cotton-Silk Jacquard",
    category: "Home Furnishing",
    gsmTag: "280 GSM • Dobby Jacquard",
    weave: "Raised Geometric Jacquard",
    basePrice: 1290,
    description:
      "Tactile cushion cover with raised geometric motifs woven directly on the loom for lasting dimension. Finished with a concealed brass zipper and cotton backing.",
    careInstructions: [
      "Spot clean or gentle cold wash inside out",
      "Do not wring or tumble dry",
      "Steam lightly on reverse side",
    ],
    origin: "Panipat, Haryana",
    width: "18 x 18 inches",
    texture: "jacquard",
    swatches: [
      { name: "Warm Sand", hex: "#D4C5B2", secondaryHex: "#9A3412" },
      { name: "Espresso", hex: "#443730", secondaryHex: "#C7B6A2" },
      { name: "Burnt Amber", hex: "#A8551B", secondaryHex: "#E7DDD0" },
    ],
    sizes: [
      { label: "Standard", multiplier: 1 },
      { label: "King", multiplier: 1.35 },
    ],
  },
  {
    id: "organic-muslin-table-runner",
    name: "Organic Muslin Table Runner",
    fabricType: "GOTS Organic Muslin",
    category: "Home Furnishing",
    gsmTag: "160 GSM • Double Gauze",
    weave: "Crinkled Double Muslin",
    basePrice: 1150,
    description:
      "Feather-soft double gauze muslin runner that brings effortless warmth to dining tables. Its delicate crinkled texture requires no ironing and drapes organically.",
    careInstructions: [
      "Machine wash cold in a laundry bag",
      "Reshape while damp and air dry",
      "No ironing required for crinkle finish",
    ],
    origin: "Kochi, Kerala",
    width: "16 x 90 inches",
    texture: "muslin",
    swatches: [
      { name: "Oatmeal", hex: "#DDD5C8", secondaryHex: "#C4B9A8" },
      { name: "Blush Clay", hex: "#C69C8E", secondaryHex: "#A87B6D" },
      { name: "Eucalyptus", hex: "#8EA096", secondaryHex: "#6D8075" },
    ],
    sizes: [
      { label: "Standard", multiplier: 1 },
      { label: "King", multiplier: 1.3 },
    ],
  },
  {
    id: "khadi-kurta-fabric",
    name: "Khadi Kurta Fabric",
    fabricType: "Handspun Ambar Khadi",
    category: "Apparel Fabrics",
    gsmTag: "155 GSM • Plain Weave",
    weave: "Handspun Handwoven",
    basePrice: 990,
    badge: "Artisan Pick",
    description:
      "Authentic handspun khadi cotton crafted for year-round comfort. Naturally regulates temperature—cool during humid summers and softly insulating in crisp evenings.",
    careInstructions: [
      "Hand wash cold with mild soap",
      "Dry flat in shade",
      "Light starch optional for crisp tailoring",
    ],
    origin: "Sabarmati, Gujarat",
    width: "44 inches (112 cm)",
    texture: "khadi",
    swatches: [
      { name: "Unbleached Ecru", hex: "#E9E3D7", secondaryHex: "#D1C7B6" },
      { name: "Turmeric", hex: "#B97D1E", secondaryHex: "#8F5E10" },
      { name: "Slate Grey", hex: "#64615E", secondaryHex: "#44413E" },
    ],
    sizes: [
      { label: "1m", multiplier: 1 },
      { label: "2.5m", multiplier: 2.35 },
      { label: "5m", multiplier: 4.5 },
    ],
  },
  {
    id: "woven-wool-shawl",
    name: "Woven Wool Shawl",
    fabricType: "Fine Merino & Pashmina Blend",
    category: "Silk & Festive",
    gsmTag: "190 GSM • Twill Weave",
    weave: "Heritage Kani Twill",
    basePrice: 3250,
    badge: "Heirloom",
    description:
      "Featherweight yet richly warm shawl woven in a classic diamond twill pattern with subtle border accents. Hand-finished with delicate eyelash fringes.",
    careInstructions: [
      "Dry clean only",
      "Air out gently between wears",
      "Fold neatly in breathable cotton storage",
    ],
    origin: "Srinagar, Kashmir",
    width: "40 x 80 inches",
    texture: "wool",
    swatches: [
      { name: "Walnut Brown", hex: "#5C473B", secondaryHex: "#3E2F26" },
      { name: "Crimson Earth", hex: "#7F2B23", secondaryHex: "#571A15" },
      { name: "Antique Ivory", hex: "#E7DFD2", secondaryHex: "#C9BCA8" },
    ],
    sizes: [
      { label: "Standard", multiplier: 1 },
      { label: "King", multiplier: 1.25 },
    ],
  },
  {
    id: "indigo-dyed-bedsheet",
    name: "Indigo Dyed Bedsheet",
    fabricType: "Natural Indigo Cotton",
    category: "Home Furnishing",
    gsmTag: "180 GSM • 300 TC Percale",
    weave: "Crisp Percale Weave",
    basePrice: 2890,
    badge: "Bestseller",
    description:
      "Vat-dyed in fermented natural indigo for deep, living tones that develop subtle character over time. Includes two matching envelope pillow covers.",
    careInstructions: [
      "Wash separately in cold water for first few washes",
      "Use mild pH-neutral detergent",
      "Dry in shade away from direct sunlight",
    ],
    origin: "Bagru, Rajasthan",
    width: "90 x 108 inches",
    texture: "indigo",
    swatches: [
      { name: "Deep Indigo", hex: "#1E3A5F", secondaryHex: "#12243B" },
      { name: "Sky Shibori", hex: "#4D739B", secondaryHex: "#DCE5EE" },
      { name: "Night Wash", hex: "#1C2733", secondaryHex: "#3C4C5C" },
    ],
    sizes: [
      { label: "Standard", multiplier: 1 },
      { label: "King", multiplier: 1.25 },
    ],
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
