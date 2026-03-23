import type { Product, Customer, Order, Collection, ShippingMethod, Category } from "./types"

export const categories: { id: Category; name: string; description: string }[] = [
  { id: "furniture", name: "Furniture", description: "Seating, tables, and storage pieces" },
  { id: "lighting", name: "Lighting", description: "Floor lamps, table lamps, and pendants" },
  { id: "decor", name: "Decor", description: "Vases, objects, and textiles" },
  { id: "kitchen", name: "Kitchen", description: "Serveware, drinkware, and tools" },
  { id: "outdoor", name: "Outdoor", description: "Garden and patio essentials" },
]

export const collections: Collection[] = [
  {
    id: "new-arrivals",
    slug: "new-arrivals",
    name: "New Arrivals",
    description: "The latest additions to our collection",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
  },
  {
    id: "best-sellers",
    slug: "best-sellers",
    name: "Best Sellers",
    description: "Our most loved pieces",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
  },
  {
    id: "sale",
    slug: "sale",
    name: "Sale",
    description: "Premium pieces at exceptional prices",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80",
  },
]

export const shippingMethods: ShippingMethod[] = [
  {
    id: "standard",
    name: "Standard Shipping",
    description: "Free over $150",
    price: 0,
    estimatedDays: "5-7 business days",
  },
  {
    id: "express",
    name: "Express Shipping",
    description: "Fast delivery",
    price: 15,
    estimatedDays: "2-3 business days",
  },
  {
    id: "next-day",
    name: "Next Day Delivery",
    description: "Fastest option",
    price: 25,
    estimatedDays: "1 business day",
  },
]

export const products: Product[] = [
  {
    id: "1",
    slug: "nordic-lounge-chair",
    name: "Nordic Lounge Chair",
    description: "A timeless lounge chair featuring clean Scandinavian lines and exceptional comfort. Crafted with a solid oak frame and premium wool upholstery, this chair brings both style and relaxation to any living space.",
    shortDescription: "Scandinavian-inspired lounge chair with oak frame",
    price: 1295,
    compareAtPrice: null,
    currency: "USD",
    category: "furniture",
    tags: ["seating", "scandinavian", "oak", "living-room"],
    images: [
      { id: "1-1", url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80", alt: "Nordic Lounge Chair", position: 0 },
      { id: "1-2", url: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80", alt: "Nordic Lounge Chair side view", position: 1 },
    ],
    variants: [
      { id: "1-v1", name: "Natural Oak / Cream", options: { color: "Cream", material: "Natural Oak" }, price: 1295, compareAtPrice: null, sku: "NLC-OAK-CRM", inventory: 8, image: null },
      { id: "1-v2", name: "Natural Oak / Charcoal", options: { color: "Charcoal", material: "Natural Oak" }, price: 1295, compareAtPrice: null, sku: "NLC-OAK-CHR", inventory: 3, image: null },
      { id: "1-v3", name: "Walnut / Cream", options: { color: "Cream", material: "Walnut" }, price: 1395, compareAtPrice: null, sku: "NLC-WAL-CRM", inventory: 5, image: null },
    ],
    inventory: 16,
    metadata: {
      material: "Solid oak frame, wool blend upholstery",
      dimensions: "W 76cm x D 85cm x H 78cm",
      weight: "18kg",
      careInstructions: "Professional cleaning recommended",
    },
    status: "active",
    isFeatured: true,
    createdAt: "2026-02-15T10:00:00Z",
    updatedAt: "2026-03-20T14:30:00Z",
  },
  {
    id: "2",
    slug: "arc-floor-lamp",
    name: "Arc Floor Lamp",
    description: "An elegant arc floor lamp that provides ambient lighting while serving as a sculptural statement piece. The brushed brass finish and marble base create a perfect balance of warmth and sophistication.",
    shortDescription: "Sculptural arc lamp with brass and marble",
    price: 695,
    compareAtPrice: 895,
    currency: "USD",
    category: "lighting",
    tags: ["floor-lamp", "brass", "marble", "statement"],
    images: [
      { id: "2-1", url: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80", alt: "Arc Floor Lamp", position: 0 },
      { id: "2-2", url: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80", alt: "Arc Floor Lamp detail", position: 1 },
    ],
    variants: [
      { id: "2-v1", name: "Brass / White Marble", options: { color: "Brass", material: "White Marble" }, price: 695, compareAtPrice: 895, sku: "AFL-BRS-WHT", inventory: 12, image: null },
      { id: "2-v2", name: "Black / Black Marble", options: { color: "Black", material: "Black Marble" }, price: 695, compareAtPrice: 895, sku: "AFL-BLK-BLK", inventory: 7, image: null },
    ],
    inventory: 19,
    metadata: {
      material: "Brushed brass, Carrara marble base",
      dimensions: "W 45cm x D 120cm x H 185cm",
      weight: "12kg",
      careInstructions: "Dust with soft cloth",
    },
    status: "active",
    isFeatured: true,
    createdAt: "2026-01-20T10:00:00Z",
    updatedAt: "2026-03-18T09:15:00Z",
  },
  {
    id: "3",
    slug: "ceramic-vase-collection",
    name: "Ceramic Vase Set",
    description: "A curated set of three handcrafted ceramic vases in varying heights. Each piece features an organic, matte finish that celebrates the natural beauty of imperfection.",
    shortDescription: "Set of three handcrafted ceramic vases",
    price: 245,
    compareAtPrice: null,
    currency: "USD",
    category: "decor",
    tags: ["vases", "ceramic", "handcrafted", "organic"],
    images: [
      { id: "3-1", url: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&q=80", alt: "Ceramic Vase Set", position: 0 },
      { id: "3-2", url: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800&q=80", alt: "Ceramic Vase detail", position: 1 },
    ],
    variants: [
      { id: "3-v1", name: "Sand", options: { color: "Sand" }, price: 245, compareAtPrice: null, sku: "CVS-SND", inventory: 25, image: null },
      { id: "3-v2", name: "Stone", options: { color: "Stone" }, price: 245, compareAtPrice: null, sku: "CVS-STN", inventory: 18, image: null },
      { id: "3-v3", name: "Terracotta", options: { color: "Terracotta" }, price: 245, compareAtPrice: null, sku: "CVS-TRC", inventory: 0, image: null },
    ],
    inventory: 43,
    metadata: {
      material: "Stoneware ceramic with matte glaze",
      dimensions: "Varies: H 15-30cm",
      weight: "2.5kg total",
      careInstructions: "Hand wash only",
    },
    status: "active",
    isFeatured: false,
    createdAt: "2026-03-01T10:00:00Z",
    updatedAt: "2026-03-19T16:45:00Z",
  },
  {
    id: "4",
    slug: "walnut-dining-table",
    name: "Walnut Dining Table",
    description: "A stunning solid walnut dining table that seats six to eight guests comfortably. The minimalist design showcases the natural grain and warmth of American black walnut.",
    shortDescription: "Solid walnut table seating 6-8",
    price: 2495,
    compareAtPrice: null,
    currency: "USD",
    category: "furniture",
    tags: ["dining", "walnut", "statement", "natural"],
    images: [
      { id: "4-1", url: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80", alt: "Walnut Dining Table", position: 0 },
      { id: "4-2", url: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80", alt: "Walnut Dining Table detail", position: 1 },
    ],
    variants: [
      { id: "4-v1", name: "180cm", options: { size: "180cm" }, price: 2495, compareAtPrice: null, sku: "WDT-180", inventory: 4, image: null },
      { id: "4-v2", name: "220cm", options: { size: "220cm" }, price: 2895, compareAtPrice: null, sku: "WDT-220", inventory: 2, image: null },
    ],
    inventory: 6,
    metadata: {
      material: "Solid American black walnut",
      dimensions: "W 90cm x L 180-220cm x H 75cm",
      weight: "45kg",
      careInstructions: "Oil periodically with wood conditioner",
    },
    status: "active",
    isFeatured: true,
    createdAt: "2026-02-01T10:00:00Z",
    updatedAt: "2026-03-15T11:20:00Z",
  },
  {
    id: "5",
    slug: "linen-throw-blanket",
    name: "Linen Throw Blanket",
    description: "A luxuriously soft stonewashed linen throw that adds texture and warmth to any space. Perfect for draping over sofas or using as a lightweight bed cover.",
    shortDescription: "Stonewashed linen throw",
    price: 175,
    compareAtPrice: null,
    currency: "USD",
    category: "decor",
    tags: ["textiles", "linen", "throw", "cozy"],
    images: [
      { id: "5-1", url: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80", alt: "Linen Throw Blanket", position: 0 },
      { id: "5-2", url: "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80", alt: "Linen Throw detail", position: 1 },
    ],
    variants: [
      { id: "5-v1", name: "Natural", options: { color: "Natural" }, price: 175, compareAtPrice: null, sku: "LTB-NAT", inventory: 35, image: null },
      { id: "5-v2", name: "Fog", options: { color: "Fog" }, price: 175, compareAtPrice: null, sku: "LTB-FOG", inventory: 28, image: null },
      { id: "5-v3", name: "Charcoal", options: { color: "Charcoal" }, price: 175, compareAtPrice: null, sku: "LTB-CHR", inventory: 22, image: null },
    ],
    inventory: 85,
    metadata: {
      material: "100% European flax linen",
      dimensions: "140cm x 200cm",
      weight: "800g",
      careInstructions: "Machine wash cold, tumble dry low",
    },
    status: "active",
    isFeatured: false,
    createdAt: "2026-03-10T10:00:00Z",
    updatedAt: "2026-03-20T08:00:00Z",
  },
  {
    id: "6",
    slug: "pendant-light-cluster",
    name: "Glass Pendant Cluster",
    description: "A modern lighting installation featuring three hand-blown glass pendants at staggered heights. Creates a dramatic focal point over dining tables or kitchen islands.",
    shortDescription: "Three hand-blown glass pendants",
    price: 895,
    compareAtPrice: null,
    currency: "USD",
    category: "lighting",
    tags: ["pendant", "glass", "dining", "statement"],
    images: [
      { id: "6-1", url: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&q=80", alt: "Glass Pendant Cluster", position: 0 },
      { id: "6-2", url: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&q=80", alt: "Glass Pendant detail", position: 1 },
    ],
    variants: [
      { id: "6-v1", name: "Clear / Brass", options: { color: "Clear", material: "Brass" }, price: 895, compareAtPrice: null, sku: "GPC-CLR-BRS", inventory: 9, image: null },
      { id: "6-v2", name: "Smoke / Black", options: { color: "Smoke", material: "Black" }, price: 895, compareAtPrice: null, sku: "GPC-SMK-BLK", inventory: 6, image: null },
    ],
    inventory: 15,
    metadata: {
      material: "Hand-blown glass, metal fixtures",
      dimensions: "Pendants: D 20-30cm, adjustable drop",
      weight: "4kg",
      careInstructions: "Dust with soft cloth",
    },
    status: "active",
    isFeatured: true,
    createdAt: "2026-02-20T10:00:00Z",
    updatedAt: "2026-03-18T13:30:00Z",
  },
  {
    id: "7",
    slug: "stoneware-dinnerware-set",
    name: "Stoneware Dinnerware Set",
    description: "A complete 16-piece dinnerware set in reactive-glaze stoneware. Each piece is unique due to the artisanal glazing process, adding character to your table.",
    shortDescription: "16-piece reactive glaze set",
    price: 395,
    compareAtPrice: 495,
    currency: "USD",
    category: "kitchen",
    tags: ["dinnerware", "stoneware", "table", "artisan"],
    images: [
      { id: "7-1", url: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80", alt: "Stoneware Dinnerware Set", position: 0 },
      { id: "7-2", url: "https://images.unsplash.com/photo-1603199506016-5f36e6d91292?w=800&q=80", alt: "Stoneware detail", position: 1 },
    ],
    variants: [
      { id: "7-v1", name: "Dune", options: { color: "Dune" }, price: 395, compareAtPrice: 495, sku: "SDS-DUN", inventory: 14, image: null },
      { id: "7-v2", name: "Ocean", options: { color: "Ocean" }, price: 395, compareAtPrice: 495, sku: "SDS-OCN", inventory: 11, image: null },
      { id: "7-v3", name: "Charcoal", options: { color: "Charcoal" }, price: 395, compareAtPrice: 495, sku: "SDS-CHR", inventory: 8, image: null },
    ],
    inventory: 33,
    metadata: {
      material: "High-fire stoneware with reactive glaze",
      dimensions: "Dinner plate: D 27cm, Bowl: D 18cm",
      weight: "8kg total",
      careInstructions: "Dishwasher and microwave safe",
    },
    status: "active",
    isFeatured: false,
    createdAt: "2026-01-15T10:00:00Z",
    updatedAt: "2026-03-12T10:45:00Z",
  },
  {
    id: "8",
    slug: "outdoor-teak-lounger",
    name: "Teak Garden Lounger",
    description: "A beautifully crafted outdoor lounger in grade-A teak. Features an adjustable backrest and wheels for easy repositioning. Built to weather gracefully over time.",
    shortDescription: "Grade-A teak outdoor lounger",
    price: 1195,
    compareAtPrice: null,
    currency: "USD",
    category: "outdoor",
    tags: ["outdoor", "teak", "lounger", "garden"],
    images: [
      { id: "8-1", url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", alt: "Teak Garden Lounger", position: 0 },
      { id: "8-2", url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", alt: "Teak Lounger detail", position: 1 },
    ],
    variants: [
      { id: "8-v1", name: "Natural Teak", options: { color: "Natural" }, price: 1195, compareAtPrice: null, sku: "TGL-NAT", inventory: 7, image: null },
    ],
    inventory: 7,
    metadata: {
      material: "Grade-A plantation teak",
      dimensions: "L 200cm x W 65cm x H 35cm",
      weight: "25kg",
      careInstructions: "Apply teak oil annually or let weather naturally",
    },
    status: "active",
    isFeatured: false,
    createdAt: "2026-03-05T10:00:00Z",
    updatedAt: "2026-03-19T14:00:00Z",
  },
  {
    id: "9",
    slug: "brass-table-lamp",
    name: "Brass Table Lamp",
    description: "A refined table lamp combining aged brass with a linen drum shade. The weighted base and thoughtful proportions make it perfect for bedside tables or desks.",
    shortDescription: "Aged brass lamp with linen shade",
    price: 345,
    compareAtPrice: null,
    currency: "USD",
    category: "lighting",
    tags: ["table-lamp", "brass", "bedroom", "desk"],
    images: [
      { id: "9-1", url: "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?w=800&q=80", alt: "Brass Table Lamp", position: 0 },
      { id: "9-2", url: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&q=80", alt: "Brass Lamp detail", position: 1 },
    ],
    variants: [
      { id: "9-v1", name: "Aged Brass / Cream", options: { color: "Cream", material: "Aged Brass" }, price: 345, compareAtPrice: null, sku: "BTL-BRS-CRM", inventory: 20, image: null },
      { id: "9-v2", name: "Aged Brass / Sand", options: { color: "Sand", material: "Aged Brass" }, price: 345, compareAtPrice: null, sku: "BTL-BRS-SND", inventory: 15, image: null },
    ],
    inventory: 35,
    metadata: {
      material: "Solid brass with linen shade",
      dimensions: "D 35cm x H 55cm",
      weight: "3kg",
      careInstructions: "Dust regularly, polish brass as desired",
    },
    status: "active",
    isFeatured: false,
    createdAt: "2026-02-10T10:00:00Z",
    updatedAt: "2026-03-17T09:30:00Z",
  },
  {
    id: "10",
    slug: "marble-side-table",
    name: "Marble Side Table",
    description: "An elegant side table featuring a genuine marble top on a slender metal frame. The natural veining ensures each piece is one of a kind.",
    shortDescription: "Genuine marble top side table",
    price: 495,
    compareAtPrice: null,
    currency: "USD",
    category: "furniture",
    tags: ["side-table", "marble", "metal", "living-room"],
    images: [
      { id: "10-1", url: "https://images.unsplash.com/photo-1565191999001-551c187427bb?w=800&q=80", alt: "Marble Side Table", position: 0 },
      { id: "10-2", url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80", alt: "Marble Side Table detail", position: 1 },
    ],
    variants: [
      { id: "10-v1", name: "White Marble / Gold", options: { color: "White", material: "Gold" }, price: 495, compareAtPrice: null, sku: "MST-WHT-GLD", inventory: 1, image: null },
      { id: "10-v2", name: "Green Marble / Black", options: { color: "Green", material: "Black" }, price: 545, compareAtPrice: null, sku: "MST-GRN-BLK", inventory: 4, image: null },
    ],
    inventory: 5,
    metadata: {
      material: "Genuine marble, powder-coated steel",
      dimensions: "D 40cm x H 50cm",
      weight: "8kg",
      careInstructions: "Use coasters, clean with damp cloth",
    },
    status: "active",
    isFeatured: false,
    createdAt: "2026-03-12T10:00:00Z",
    updatedAt: "2026-03-20T11:00:00Z",
  },
  {
    id: "11",
    slug: "modular-storage-unit",
    name: "Modular Storage Unit",
    description: "A versatile modular storage system that adapts to your space and needs. Combines open shelving with closed cabinets in a clean, contemporary design.",
    shortDescription: "Customizable modular storage",
    price: 1695,
    compareAtPrice: null,
    currency: "USD",
    category: "furniture",
    tags: ["storage", "modular", "office", "living-room"],
    images: [
      { id: "11-1", url: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80", alt: "Modular Storage Unit", position: 0 },
      { id: "11-2", url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80", alt: "Storage Unit detail", position: 1 },
    ],
    variants: [
      { id: "11-v1", name: "Oak / White", options: { color: "White", material: "Oak" }, price: 1695, compareAtPrice: null, sku: "MSU-OAK-WHT", inventory: 5, image: null },
      { id: "11-v2", name: "Walnut / Charcoal", options: { color: "Charcoal", material: "Walnut" }, price: 1795, compareAtPrice: null, sku: "MSU-WAL-CHR", inventory: 3, image: null },
    ],
    inventory: 8,
    metadata: {
      material: "Solid wood frame, lacquered MDF panels",
      dimensions: "W 160cm x D 40cm x H 180cm",
      weight: "65kg",
      careInstructions: "Dust regularly, avoid direct sunlight",
    },
    status: "active",
    isFeatured: false,
    createdAt: "2026-02-25T10:00:00Z",
    updatedAt: "2026-03-16T15:20:00Z",
  },
  {
    id: "12",
    slug: "copper-serving-bowl",
    name: "Copper Serving Bowl",
    description: "A statement serving bowl in hand-hammered copper with a food-safe lacquer finish. Perfect for fruits, salads, or as a striking centerpiece.",
    shortDescription: "Hand-hammered copper bowl",
    price: 165,
    compareAtPrice: null,
    currency: "USD",
    category: "kitchen",
    tags: ["serveware", "copper", "handcrafted", "table"],
    images: [
      { id: "12-1", url: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80", alt: "Copper Serving Bowl", position: 0 },
    ],
    variants: [
      { id: "12-v1", name: "Small", options: { size: "Small" }, price: 165, compareAtPrice: null, sku: "CSB-SM", inventory: 18, image: null },
      { id: "12-v2", name: "Large", options: { size: "Large" }, price: 225, compareAtPrice: null, sku: "CSB-LG", inventory: 12, image: null },
    ],
    inventory: 30,
    metadata: {
      material: "Hand-hammered copper with food-safe lacquer",
      dimensions: "Small: D 25cm, Large: D 35cm",
      weight: "Small: 400g, Large: 700g",
      careInstructions: "Hand wash, dry immediately",
    },
    status: "active",
    isFeatured: false,
    createdAt: "2026-03-08T10:00:00Z",
    updatedAt: "2026-03-18T10:00:00Z",
  },
]

export const customers: Customer[] = [
  {
    id: "c1",
    email: "emma.wilson@email.com",
    firstName: "Emma",
    lastName: "Wilson",
    phone: "+1 (555) 123-4567",
    totalOrders: 8,
    totalSpent: 4250,
    createdAt: "2025-06-15T10:00:00Z",
  },
  {
    id: "c2",
    email: "james.chen@email.com",
    firstName: "James",
    lastName: "Chen",
    phone: "+1 (555) 234-5678",
    totalOrders: 5,
    totalSpent: 2890,
    createdAt: "2025-08-22T10:00:00Z",
  },
  {
    id: "c3",
    email: "sofia.rodriguez@email.com",
    firstName: "Sofia",
    lastName: "Rodriguez",
    phone: "+1 (555) 345-6789",
    totalOrders: 12,
    totalSpent: 7650,
    createdAt: "2025-03-10T10:00:00Z",
  },
  {
    id: "c4",
    email: "michael.brown@email.com",
    firstName: "Michael",
    lastName: "Brown",
    phone: "+1 (555) 456-7890",
    totalOrders: 3,
    totalSpent: 1495,
    createdAt: "2025-11-05T10:00:00Z",
  },
  {
    id: "c5",
    email: "olivia.taylor@email.com",
    firstName: "Olivia",
    lastName: "Taylor",
    phone: "+1 (555) 567-8901",
    totalOrders: 6,
    totalSpent: 3420,
    createdAt: "2025-09-18T10:00:00Z",
  },
]

export const orders: Order[] = [
  {
    id: "o1",
    orderNumber: "HAUS-10001",
    customer: customers[0],
    items: [
      { productId: "1", variantId: "1-v1", name: "Nordic Lounge Chair", variantName: "Natural Oak / Cream", price: 1295, quantity: 1, image: products[0].images[0].url },
      { productId: "5", variantId: "5-v1", name: "Linen Throw Blanket", variantName: "Natural", price: 175, quantity: 2, image: products[4].images[0].url },
    ],
    subtotal: 1645,
    shipping: 0,
    tax: 131.60,
    total: 1776.60,
    status: "fulfilled",
    paymentStatus: "paid",
    fulfillmentStatus: "fulfilled",
    trackingNumber: "1Z999AA10123456784",
    carrier: "FedEx",
    shippingAddress: { firstName: "Emma", lastName: "Wilson", address1: "123 Park Avenue", city: "New York", state: "NY", zip: "10001", country: "United States", phone: "+1 (555) 123-4567" },
    shippingMethod: shippingMethods[0],
    createdAt: "2026-03-15T14:30:00Z",
    updatedAt: "2026-03-18T09:00:00Z",
    timeline: [
      { id: "e1", type: "placed", message: "Order placed", timestamp: "2026-03-15T14:30:00Z" },
      { id: "e2", type: "paid", message: "Payment received", timestamp: "2026-03-15T14:31:00Z" },
      { id: "e3", type: "processing", message: "Order processing", timestamp: "2026-03-16T08:00:00Z" },
      { id: "e4", type: "packed", message: "Order packed", timestamp: "2026-03-16T16:00:00Z" },
      { id: "e5", type: "shipped", message: "Shipped via FedEx", timestamp: "2026-03-17T10:00:00Z" },
      { id: "e6", type: "in_transit", message: "Package in transit", timestamp: "2026-03-17T18:00:00Z" },
      { id: "e7", type: "delivered", message: "Delivered", timestamp: "2026-03-18T09:00:00Z" },
      { id: "e8", type: "fulfilled", message: "Order fulfilled", timestamp: "2026-03-18T09:00:00Z" },
    ],
  },
  {
    id: "o2",
    orderNumber: "HAUS-10002",
    customer: customers[1],
    items: [
      { productId: "2", variantId: "2-v1", name: "Arc Floor Lamp", variantName: "Brass / White Marble", price: 695, quantity: 1, image: products[1].images[0].url },
    ],
    subtotal: 695,
    shipping: 0,
    tax: 55.60,
    total: 750.60,
    status: "paid",
    paymentStatus: "paid",
    fulfillmentStatus: "shipped",
    trackingNumber: "9400111899223456789012",
    carrier: "UPS",
    shippingAddress: { firstName: "James", lastName: "Chen", address1: "456 Oak Street", city: "San Francisco", state: "CA", zip: "94102", country: "United States", phone: "+1 (555) 234-5678" },
    shippingMethod: shippingMethods[1],
    createdAt: "2026-03-19T10:15:00Z",
    updatedAt: "2026-03-21T14:00:00Z",
    timeline: [
      { id: "e1", type: "placed", message: "Order placed", timestamp: "2026-03-19T10:15:00Z" },
      { id: "e2", type: "paid", message: "Payment received", timestamp: "2026-03-19T10:16:00Z" },
      { id: "e3", type: "processing", message: "Order processing", timestamp: "2026-03-20T09:00:00Z" },
      { id: "e4", type: "packed", message: "Order packed", timestamp: "2026-03-20T15:00:00Z" },
      { id: "e5", type: "shipped", message: "Shipped via UPS", timestamp: "2026-03-21T14:00:00Z" },
    ],
  },
  {
    id: "o3",
    orderNumber: "HAUS-10003",
    customer: customers[2],
    items: [
      { productId: "4", variantId: "4-v2", name: "Walnut Dining Table", variantName: "220cm", price: 2895, quantity: 1, image: products[3].images[0].url },
      { productId: "6", variantId: "6-v1", name: "Glass Pendant Cluster", variantName: "Clear / Brass", price: 895, quantity: 1, image: products[5].images[0].url },
    ],
    subtotal: 3790,
    shipping: 0,
    tax: 303.20,
    total: 4093.20,
    status: "pending",
    paymentStatus: "pending",
    fulfillmentStatus: "unfulfilled",
    shippingAddress: { firstName: "Sofia", lastName: "Rodriguez", address1: "789 Elm Drive", city: "Austin", state: "TX", zip: "78701", country: "United States", phone: "+1 (555) 345-6789" },
    shippingMethod: shippingMethods[0],
    createdAt: "2026-03-20T16:45:00Z",
    updatedAt: "2026-03-20T16:45:00Z",
    timeline: [
      { id: "e1", type: "placed", message: "Order placed", timestamp: "2026-03-20T16:45:00Z" },
    ],
  },
  {
    id: "o4",
    orderNumber: "HAUS-10004",
    customer: customers[3],
    items: [
      { productId: "7", variantId: "7-v1", name: "Stoneware Dinnerware Set", variantName: "Dune", price: 395, quantity: 1, image: products[6].images[0].url },
      { productId: "12", variantId: "12-v2", name: "Copper Serving Bowl", variantName: "Large", price: 225, quantity: 1, image: products[11].images[0].url },
    ],
    subtotal: 620,
    shipping: 15,
    tax: 49.60,
    total: 684.60,
    status: "fulfilled",
    paymentStatus: "paid",
    fulfillmentStatus: "delivered",
    trackingNumber: "794644790123",
    carrier: "FedEx",
    shippingAddress: { firstName: "Michael", lastName: "Brown", address1: "321 Maple Lane", city: "Chicago", state: "IL", zip: "60601", country: "United States", phone: "+1 (555) 456-7890" },
    shippingMethod: shippingMethods[1],
    createdAt: "2026-03-12T11:20:00Z",
    updatedAt: "2026-03-15T14:00:00Z",
    timeline: [
      { id: "e1", type: "placed", message: "Order placed", timestamp: "2026-03-12T11:20:00Z" },
      { id: "e2", type: "paid", message: "Payment received", timestamp: "2026-03-12T11:21:00Z" },
      { id: "e3", type: "processing", message: "Order processing", timestamp: "2026-03-13T09:00:00Z" },
      { id: "e4", type: "packed", message: "Order packed", timestamp: "2026-03-13T14:00:00Z" },
      { id: "e5", type: "shipped", message: "Shipped via FedEx", timestamp: "2026-03-14T08:00:00Z" },
      { id: "e6", type: "in_transit", message: "Package in transit", timestamp: "2026-03-14T16:00:00Z" },
      { id: "e7", type: "out_for_delivery", message: "Out for delivery", timestamp: "2026-03-15T08:00:00Z" },
      { id: "e8", type: "delivered", message: "Delivered", timestamp: "2026-03-15T14:00:00Z" },
    ],
  },
  {
    id: "o5",
    orderNumber: "HAUS-10005",
    customer: customers[4],
    items: [
      { productId: "9", variantId: "9-v1", name: "Brass Table Lamp", variantName: "Aged Brass / Cream", price: 345, quantity: 2, image: products[8].images[0].url },
    ],
    subtotal: 690,
    shipping: 0,
    tax: 55.20,
    total: 745.20,
    status: "cancelled",
    paymentStatus: "paid",
    fulfillmentStatus: "cancelled",
    shippingAddress: { firstName: "Olivia", lastName: "Taylor", address1: "567 Pine Street", city: "Seattle", state: "WA", zip: "98101", country: "United States", phone: "+1 (555) 567-8901" },
    shippingMethod: shippingMethods[0],
    createdAt: "2026-03-10T09:30:00Z",
    updatedAt: "2026-03-11T14:00:00Z",
    timeline: [
      { id: "e1", type: "placed", message: "Order placed", timestamp: "2026-03-10T09:30:00Z" },
      { id: "e2", type: "paid", message: "Payment received", timestamp: "2026-03-10T09:31:00Z" },
      { id: "e3", type: "cancelled", message: "Order cancelled by customer", timestamp: "2026-03-11T14:00:00Z" },
    ],
  },
]

// Helper functions
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category && p.status === "active")
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured && p.status === "active")
}

export function getNewArrivals(): Product[] {
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
  return products
    .filter((p) => new Date(p.createdAt) > thirtyDaysAgo && p.status === "active")
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function getSaleProducts(): Product[] {
  return products.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price && p.status === "active")
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.status === "active" &&
        (p.category === product.category || p.tags.some((t) => product.tags.includes(t)))
    )
    .slice(0, limit)
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase()
  return products.filter(
    (p) =>
      p.status === "active" &&
      (p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        p.tags.some((t) => t.toLowerCase().includes(lowerQuery)) ||
        p.category.toLowerCase().includes(lowerQuery))
  )
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function getOrderById(id: string): Order | undefined {
  return orders.find((o) => o.id === id)
}

export function getCustomerById(id: string): Customer | undefined {
  return customers.find((c) => c.id === id)
}
