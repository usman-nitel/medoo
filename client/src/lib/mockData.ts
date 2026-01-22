// Mock Data for MEDO Marketplace

export type AdClass = "CLA_1" | "CLA_2" | "CLA_3" | null;

export interface Product {
  id: string;
  seller_id: string;
  name: string;
  description: string;
  price: number;
  stock_quantity: number;
  category: string;
  image_url: string;
  is_active: boolean;
  ad_class: AdClass;
  rating: number;
  reviews: number;
}

export const CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home & Garden",
  "Beauty",
  "Sports",
  "Toys"
];

export const PRODUCTS: Product[] = [
  // CLA_3: Premium Spotlight (Hero)
  {
    id: "p1",
    seller_id: "sell_1",
    name: "Sony WH-1000XM5 Wireless Headphones",
    description: "Industry-leading noise cancellation, exceptional sound quality, and clear calls. Ultra-comfortable lightweight design.",
    price: 348.00,
    stock_quantity: 45,
    category: "Electronics",
    image_url: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=1000",
    is_active: true,
    ad_class: "CLA_3",
    rating: 4.8,
    reviews: 1240
  },
  {
    id: "p2",
    seller_id: "sell_2",
    name: "MacBook Air M2",
    description: "Strikingly thin design. Supercharged by the M2 chip. Up to 18 hours of battery life.",
    price: 1099.00,
    stock_quantity: 12,
    category: "Electronics",
    image_url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&q=80&w=1000",
    is_active: true,
    ad_class: "CLA_3",
    rating: 4.9,
    reviews: 850
  },
  
  // CLA_2: Featured Products
  {
    id: "p3",
    seller_id: "sell_1",
    name: "Nike Air Max 270",
    description: "Nike's first lifestyle Air Max brings you style, comfort and big attitude.",
    price: 150.00,
    stock_quantity: 100,
    category: "Fashion",
    image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000",
    is_active: true,
    ad_class: "CLA_2",
    rating: 4.5,
    reviews: 320
  },
  {
    id: "p4",
    seller_id: "sell_3",
    name: "Modern Velvet Sofa",
    description: "A mid-century modern style sofa with soft velvet fabric and sturdy wood legs.",
    price: 799.00,
    stock_quantity: 5,
    category: "Home & Garden",
    image_url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000",
    is_active: true,
    ad_class: "CLA_2",
    rating: 4.7,
    reviews: 45
  },
  {
    id: "p5",
    seller_id: "sell_2",
    name: "Canon EOS R6 Mark II",
    description: "Full-frame mirrorless camera for photographers and videographers.",
    price: 2499.00,
    stock_quantity: 8,
    category: "Electronics",
    image_url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000",
    is_active: true,
    ad_class: "CLA_2",
    rating: 4.9,
    reviews: 67
  },

  // CLA_1: Basic Boost (Search Results)
  {
    id: "p6",
    seller_id: "sell_3",
    name: "Organic Face Serum",
    description: "Vitamin C enriched serum for glowing skin. All natural ingredients.",
    price: 45.00,
    stock_quantity: 200,
    category: "Beauty",
    image_url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1000",
    is_active: true,
    ad_class: "CLA_1",
    rating: 4.2,
    reviews: 89
  },
  {
    id: "p7",
    seller_id: "sell_1",
    name: "Yoga Mat Professional",
    description: "Non-slip surface, eco-friendly material, includes carrying strap.",
    price: 35.00,
    stock_quantity: 150,
    category: "Sports",
    image_url: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=1000",
    is_active: true,
    ad_class: "CLA_1",
    rating: 4.6,
    reviews: 210
  },

  // Regular Products (No Ads)
  {
    id: "p8",
    seller_id: "sell_2",
    name: "Classic Denim Jacket",
    description: "Timeless style, durable denim, perfect for layering.",
    price: 65.00,
    stock_quantity: 40,
    category: "Fashion",
    image_url: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=1000",
    is_active: true,
    ad_class: null,
    rating: 4.3,
    reviews: 56
  },
  {
    id: "p9",
    seller_id: "sell_3",
    name: "Smart Coffee Maker",
    description: "WiFi enabled coffee maker. Schedule your brew from your phone.",
    price: 120.00,
    stock_quantity: 25,
    category: "Home & Garden",
    image_url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1000",
    is_active: true,
    ad_class: null,
    rating: 4.0,
    reviews: 34
  },
  {
    id: "p10",
    seller_id: "sell_1",
    name: "Wireless Gaming Mouse",
    description: "High precision sensor, RGB lighting, long battery life.",
    price: 55.00,
    stock_quantity: 60,
    category: "Electronics",
    image_url: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&q=80&w=1000",
    is_active: true,
    ad_class: null,
    rating: 4.4,
    reviews: 112
  },
  {
    id: "p11",
    seller_id: "sell_2",
    name: "Leather Wallet",
    description: "Genuine leather, slim profile, RFID blocking.",
    price: 30.00,
    stock_quantity: 80,
    category: "Fashion",
    image_url: "https://images.unsplash.com/photo-1627123424574-181ce5171c98?auto=format&fit=crop&q=80&w=1000",
    is_active: true,
    ad_class: null,
    rating: 4.7,
    reviews: 90
  },
  {
    id: "p12",
    seller_id: "sell_3",
    name: "Ceramic Plant Pot",
    description: "Minimalist design, drainage hole, saucer included.",
    price: 25.00,
    stock_quantity: 120,
    category: "Home & Garden",
    image_url: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=1000",
    is_active: true,
    ad_class: null,
    rating: 4.8,
    reviews: 75
  }
];
