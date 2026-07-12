export type ProductBadge = "Best Seller" | "New Arrival" | "Premium" | "Lightweight" | "Match Ready";

export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  shortDescription: string;
  longDescription: string;
  imageFolder: string;
  imageCount: number;
  imageExtension: "png" | "webp" | "jpg" | "JPG" | "jpeg" | "JPEG";
  /** Optional short product video placed in public/products/<product-id>/. */
  video?: string;
  sizes: number[];
  stock: Record<number, number>;
  category: "Rubber Studs" | "Metal Spikes" | "Casuals" | "Sunglasses" | "iPhone Covers";
  brand: "Cric Store";
  weight: string;
  material: string;
  colorOptions: string[];
  badges: ProductBadge[];
  features: string[];
};

export const products: Product[] = [
  {
    id: "FW001",
    slug: "Cric-Store Outdoors For Men",
    name: "Cric Store Outdoors For Men",
    subtitle: "Cricket Rubber studs for mens",
    price: 999,
    shortDescription: "Built for everyday cricketers, the Cric-Store All-Rounder combines lightweight comfort, dependable grip, and lasting durability for practice sessions and weekend matches.",
    longDescription:
  "The Cric-Store All-Rounder is designed for players who need one shoe that performs in every aspect of the game. Whether you&apos;re opening the batting, charging in with the new ball, or chasing boundaries in the field, its lightweight construction, durable PVC and leather upper, and high-traction rubber stud outsole provide the confidence to play your natural game. Comfortable enough for long practice sessions and tough enough for regular match use, it&apos;s the perfect companion for developing cricketers.",

    imageFolder: "FW001",
    imageCount: 7,
    imageExtension: "webp",
    sizes: [6,7, 8, 9, 10, 11],
    stock: { 6: 6, 7: 5, 8: 10, 9: 10, 10: 3, 11: 4 },
    category: "Rubber Studs",
    brand: "Cric Store",
    weight: "800g pair",
    material: "PVC, Leather, Rubber Sole",
    colorOptions: ["White / Blue"],
    badges: ["Best Seller", "Lightweight"],
features: [
  "All-round performance for every playing position",
  "High-traction rubber studs for confident footing",
  "Lightweight build reduces fatigue",
  "PVC & leather upper for lasting durability",
  "Soft cushioned footbed for extended comfort",
  "Secure lace-up fit",
  "Reliable grip on turf and matting wickets",
  "Ideal for practice sessions and club matches",
],
  },{
  id: "FW002",
  slug: "Cric-Store-aviator-multicolor",
  name: "Cric Store AVIATOR",
  subtitle: "Cricket Rubber studs for mens",
  price: 999,

shortDescription:
  "Engineered for quick movement, the Cric-Store AVIATOR delivers lightweight comfort, responsive grip, and the agility needed for explosive cricket performance.",

longDescription:
  "Built for players who rely on speed and sharp footwork, the Cric-Store AVIATOR keeps you light on your feet from the first ball to the final over. The durable PVC and leather upper offers long-lasting support without adding unnecessary weight, while the high-traction rubber stud outsole helps you accelerate, pivot, and change direction with confidence. Whether you&apos;re sprinting between the wickets, chasing down boundaries, or delivering your run-up, AVIATOR is designed to keep you moving faster.",

  imageFolder: "FW002",
  imageCount: 8,
  imageExtension: "webp",

  sizes: [6, 7, 8, 9, 10, 11],

  stock: {
    6: 100,
    7: 100,
    8: 100,
    9: 100,
    10: 100,
    11: 100,
  },

  category: "Rubber Studs",

  brand: "Cric Store",

  weight: "1000g pair",

  material: "PVC & Leather upper, Rubber outsole",

  colorOptions: [
    "Multicolor",
  ],

badges: [
  "Lightweight",
  "Match Ready",
],

features: [
  "Speed-focused lightweight construction",
  "Responsive rubber studs for quick direction changes",
  "Flexible PVC & leather upper",
  "Secure lace-up lockdown fit",
  "Fast acceleration with dependable traction",
  "Comfortable during long innings",
  "Excellent control on turf and hard wickets",
  "Built for agile batsmen and dynamic fielders",
],
},
{
  id: "FW003",
  slug: "Cric-Store-comfortt-white-red",
  name: "Cric Store COMFORTT",
  subtitle: "Cricket Rubber studs for mens",
  price: 999,

shortDescription:
  "Designed for players who spend hours on the field, Cric-Store COMFORTT delivers superior cushioning, stable support, and lasting comfort from the first over to the last.",

longDescription:
  "Long practice sessions and full-day matches demand footwear that never lets you down. Cric-Store COMFORTT is engineered with comfort as its highest priority, combining a supportive PU and leather upper with a durable rubber outsole that provides dependable grip without compromising flexibility. The cushioned interior helps reduce foot fatigue, allowing you to stay focused on your game instead of your feet. Whether you&apos;re batting for long innings, bowling extended spells, or spending the day in the field, COMFORTT keeps you comfortable every step of the way.",

  imageFolder: "FW003",
  imageCount:8,
  imageExtension: "webp",

  sizes: [6, 7, 8, 9, 10, 11],

  stock: {
    6: 99,
    7: 99,
    8: 99,
    9: 99,
    10: 99,
    11: 99,
  },

    category: "Rubber Studs",

  brand: "Cric Store",

  weight: "1000g pair",

  material: "PU & Leather upper, Rubber outsole",

  colorOptions: [
    "White / Red",
  ],

badges: [
  "Premium",
],

features: [
  "Enhanced cushioning for all-day comfort",
  "Supportive PU & leather upper",
  "Stable outsole for confident movement",
  "Soft interior minimizes foot fatigue",
  "Balanced grip for batting and bowling",
  "Comfort-focused fit for extended wear",
  "Durable construction for regular practice",
  "Built for long innings and match days",
],
},{
  id: "FW004",
  slug: "Cric-Store-hike-white-orange-black",
  name: "Cric Store HIKE",
  subtitle: "Cricket Rubber studs for mens",
  price: 999,

shortDescription:
  "Built for relentless training, Cric-Store HIKE combines rugged durability, dependable traction, and lasting comfort for cricketers who never skip practice.",

longDescription:
  "Cric-Store HIKE is made for players who spend more time on the ground than anywhere else. Designed to withstand daily practice, fitness drills, and competitive matches, its durable PU upper resists everyday wear while the high-grip rubber stud outsole delivers confident footing on turf and hard wickets. The supportive construction keeps your feet stable during explosive movements, making HIKE the ideal choice for cricketers who demand durability without sacrificing comfort.",

  imageFolder: "FW004",
  imageCount: 5,
  imageExtension: "JPG",

  sizes: [6, 7, 8, 9, 10, 11],

  stock: {
    6: 96,
    7: 96,
    8: 96,
    9: 96,
    10: 96,
    11: 96,
  },

  category: "Rubber Studs",

  brand: "Cric Store",

  weight: "1300g pair",

  material: "PU upper, Rubber stud outsole",

  colorOptions: [
    "White / Orange / Black",
  ],

badges: [
],

features: [
  "Abrasion-resistant PU upper",
  "Built for daily practice sessions",
  "Heavy-duty rubber studs for lasting traction",
  "Stable platform for quick footwork",
  "Comfortable fit during extended training",
  "Reinforced construction for long-term durability",
  "Reliable grip on turf and hard pitches",
  "Ideal for serious practice and match preparation",
],
},{
  id: "FW005",
  slug: "Cric-Store-1313fw-orange-white-black",
  name: "Cric Store 1313FW",
  subtitle: "Cricket Rubber studs for mens",
  price: 999,

  shortDescription:
    "Premium rubber-stud cricket shoes with memory foam cushioning, anti-skid grip, and a durable PU mesh construction.",

  longDescription:
    "Cric-Store 1313FW cricket shoes are engineered for players seeking superior comfort, stability, and reliable traction throughout every innings. The PU, mesh, and synthetic leather upper provides breathability and long-lasting durability, while the memory foam inner enhances cushioning during extended play. Featuring anti-skid rubber studs, a reinforced toe, and a full rubber outsole, these shoes deliver excellent grip and support for batting, bowling, and fielding on turf and hard cricket surfaces.",

  imageFolder: "FW005",
  imageCount: 1,
  imageExtension: "JPG",

  sizes: [6, 7, 8, 9, 10, 11],

  stock: {
    6: 98,
    7: 98,
    8: 98,
    9: 98,
    10: 98,
    11: 98,
  },

  category: "Rubber Studs",

  brand: "Cric Store",

  weight: "900g pair",

  material:
    "PU, Mesh & Synthetic Leather upper, Memory Foam inner, Rubber stud outsole",

  colorOptions: [
    "Orange / White / Black",
  ],

  badges: [
    "Premium",
    "Lightweight",
  ],

  features: [
    "Anti-skid rubber stud outsole",
    "Memory foam inner cushioning",
    "PU, mesh & synthetic leather upper",
    "Reinforced toe protection",
    "High molding technology construction",
    "External stability support",
    "Breathable and durable design",
    "Full rubber outsole",
    "Comfortable for batting, bowling & fielding",
    "Lace-up closure",
  ],
},{
  id: "FW006",
  slug: "Cric-Store-blue-pk-gel-blue-white",
  name: "Cric Store BLUE PK GEL",
  subtitle: "Cricket Rubber studs for mens",
  price: 999,

  shortDescription:
    "Premium unisex rubber-stud cricket shoes with memory foam cushioning, textured outsole, and superior grip for match-day performance.",

  longDescription:
    "Cric-Store BLUE PK GEL cricket shoes are designed for players who demand comfort, stability, and dependable traction on the field. Built with a premium PU upper, memory foam inner cushioning, and a durable rubber stud outsole, these shoes provide excellent grip and support during batting, bowling, and fielding. The textured outsole, pull tab, and secure lace-up design ensure a comfortable fit and confident movement throughout every match.",

  imageFolder: "FW006",
  imageCount: 7,
  imageExtension: "JPG",

  sizes: [6, 7, 8, 9, 10, 11],

  stock: {
    6: 93,
    7: 93,
    8: 93,
    9: 93,
    10: 93,
    11: 93,
  },

  category: "Rubber Studs",

  brand: "Cric Store",

  weight: "800g pair",

  material:
    "PU upper, Memory Foam inner, Top Grain leather finish, Rubber stud outsole",

  colorOptions: [
    "Blue / White",
  ],

  badges: [
    "Premium",
    "Match Ready",
  ],

  features: [
    "High-grip rubber stud outsole",
    "Memory foam inner cushioning",
    "Premium PU upper",
    "Top grain leather finish",
    "Textured outsole for enhanced traction",
    "Secure lace-up closure",
    "Convenient pull tab",
    "Comfortable for batting, bowling & fielding",
    "Durable sports construction",
    "Unisex design",
  ],
},{
  id: "FW007",
  slug: "Cric-Store-striker-blue",
  name: "Cric Store Striker",
  subtitle: "Cricket Rubber studs for mens",
  price: 999,

  shortDescription:
    "Durable rubber-stud cricket shoes with PVC and leather upper, built for reliable grip and everyday cricket performance.",

  longDescription:
    "Cric-Store 8487 cricket shoes are designed for players looking for dependable comfort, stability, and traction during practice sessions and matches. Featuring a durable PVC and leather upper with a high-grip rubber stud outsole, these shoes provide reliable performance on turf and hard cricket surfaces. The lightweight construction and secure lace-up design ensure lasting comfort while batting, bowling, and fielding.",

  imageFolder: "FW007",
  imageCount: 6,
  imageExtension: "JPG",

  sizes: [6, 7, 8, 9, 10, 11],

  stock: {
    6: 100,
    7: 100,
    8: 100,
    9: 100,
    10: 100,
    11: 100,
  },

  category: "Rubber Studs",

  brand: "Cric Store",

  weight: "1200g pair",

  material: "PVC & Leather upper, Rubber stud outsole",

  colorOptions: [
    "Blue",
  ],

  badges: [
    "Lightweight",
  ],

  features: [
    "PVC & leather upper",
    "High-grip rubber stud outsole",
    "Lace-up closure",
    "Lightweight construction",
    "Comfortable fit for extended play",
    "Durable sports construction",
    "Suitable for batting, bowling & fielding",
    "Designed for turf and hard cricket surfaces",
  ],
},{
  id: "FW008",
  slug: "Cric-Store-pk-gel-white-green-black",
  name: "Cric Store PK GEL",
  subtitle: "Cricket Rubber studs for mens",
  price: 999,

  shortDescription:
    "Premium unisex rubber-stud cricket shoes with memory foam cushioning, secure dual closure, and superior grip for peak performance.",

  longDescription:
    "Cric-Store PK GEL cricket shoes are engineered for cricketers who demand stability, comfort, and dependable traction on every delivery. Built with a premium PU upper, memory foam cushioning, and a durable rubber stud outsole, these shoes provide excellent grip on turf and hard wickets. The lace-up design with an adjustable hook-and-loop strap ensures a locked-in fit, while the textured outsole enhances control during batting, bowling, and fielding.",

  imageFolder: "FW008",
  imageCount: 6,
  imageExtension: "JPG",

  sizes: [6, 7, 8, 9, 10, 11],

  stock: {
    6: 10,
    7: 10,
    8: 10,
    9: 10,
    10: 10,
    11: 10,
  },

  category: "Rubber Studs",

  brand: "Cric Store",

  weight: "800g pair",

  material:
    "PU upper, Memory Foam inner, Top Grain leather finish, Rubber stud outsole",

  colorOptions: [
    "White / Green / Black",
  ],

  badges: [
    "Premium",
    "Match Ready",
  ],

  features: [
    "High-grip rubber stud outsole",
    "Memory foam inner cushioning",
    "Premium PU upper",
    "Top grain leather finish",
    "Textured outsole for enhanced traction",
    "Dual lace-up & hook-and-loop closure",
    "Convenient pull tab",
    "Comfortable for batting, bowling & fielding",
    "Durable sports construction",
    "Unisex design",
  ],
},{
  id: "FW009",
  slug: "Cric-Store-blaze-orange-white",
  name: "Cric Store Blaze",
  subtitle: "Cricket Rubber studs for mens",
  price: 999,

  shortDescription:
    "Premium unisex rubber-stud cricket shoes with memory foam cushioning, textured outsole, and exceptional grip for match-winning performance.",

  longDescription:
    "Cric-Store Blaze cricket shoes are built for cricketers who demand stability, comfort, and reliable traction throughout every innings. Crafted with a premium PU upper, memory foam cushioning, and a durable rubber stud outsole, these shoes provide outstanding grip on turf and hard wickets. The textured outsole, secure lace-up fit, and performance-focused construction make them ideal for batting, bowling, and agile fielding.",

  imageFolder: "FW009",
  imageCount: 7,
  imageExtension: "JPG",

  sizes: [6, 7, 8, 9, 10, 11],

  stock: {
    6: 100,
    7: 100,
    8: 100,
    9: 100,
    10: 100,
    11: 100,
  },

  category: "Rubber Studs",

  brand: "Cric Store",

  weight: "800g pair",

  material:
    "PU upper, Memory Foam inner, Top Grain leather finish, Rubber stud outsole",

  colorOptions: [
    "Orange / White",
  ],

  badges: [
    "Premium",
    "Match Ready",
  ],

  features: [
    "High-grip rubber stud outsole",
    "Memory foam inner cushioning",
    "Premium PU upper",
    "Top grain leather finish",
    "Textured outsole for enhanced traction",
    "Secure lace-up closure",
    "Comfortable for batting, bowling & fielding",
    "Durable sports construction",
    "Unisex design",
    "Includes one pair of cricket shoes",
  ],
},
];

export const categories = Array.from(new Set(products.map((product) => product.category)));

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductBySlugOrId(slugOrId: string) {
  const normalized = slugOrId.toLowerCase();
  return products.find((product) => product.slug.toLowerCase() === normalized || product.id.toLowerCase() === normalized);
}

export function getProductPath(product: Product) {
  return `/products/${product.id.toLowerCase()}`;
}

export function getProductImages(product: Product) {
  return Array.from(
    { length: Math.min(product.imageCount, 5) },
    (_, index) => `/products/${product.imageFolder}/${index + 1}.${product.imageExtension}`,
  );
}

export type ProductMedia =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; alt: string };

export function getProductMedia(product: Product): ProductMedia[] {
  const images = getProductImages(product).map((src, index) => ({
    type: "image" as const,
    src,
    alt: `${product.name} view ${index + 1}`,
  }));

  return product.video
    ? [...images, { type: "video", src: product.video, alt: `${product.name} product video` }]
    : images;
}

export function getProductImageVariants(product: Product, index = 0) {
  const imageNumber = index + 1;
  const extensions = [product.imageExtension, "webp", "JPG", "jpg", "jpeg", "JPEG"];

  return Array.from(new Set(extensions)).map((extension) => `/products/${product.imageFolder}/${imageNumber}.${extension}`);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}
