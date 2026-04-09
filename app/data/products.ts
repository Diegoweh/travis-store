export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  platform: "amazon" | "ebay";
  link: string;
  category: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Vintage Leather Wallet",
    description: "Slim bifold leather wallet with RFID protection. Holds up to 8 cards.",
    price: "$29.99",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=300&fit=crop",
    platform: "amazon",
    link: "https://www.amazon.com",
    category: "Accessories",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    description: "Compact 75% mechanical keyboard with blue switches. Retro keycaps included.",
    price: "$79.99",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop",
    platform: "amazon",
    link: "https://www.amazon.com",
    category: "Electronics",
  },
  {
    id: 3,
    name: "Ceramic Coffee Mug",
    description: "Hand-crafted 14oz ceramic mug. Dishwasher safe with ergonomic handle.",
    price: "$18.50",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=300&fit=crop",
    platform: "ebay",
    link: "https://www.ebay.com",
    category: "Kitchen",
    badge: "New",
  },
  {
    id: 4,
    name: "Canvas Tote Bag",
    description: "Heavy-duty cotton canvas bag with inner pocket. Eco-friendly and reusable.",
    price: "$22.00",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
    platform: "ebay",
    link: "https://www.ebay.com",
    category: "Accessories",
  },
  {
    id: 5,
    name: "Desk Lamp LED",
    description: "Adjustable LED desk lamp with 3 color modes and USB charging port.",
    price: "$45.00",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop",
    platform: "amazon",
    link: "https://www.amazon.com",
    category: "Electronics",
    badge: "Sale",
  },
  {
    id: 6,
    name: "Wooden Notebook",
    description: "Hardcover notebook with 200 dotted pages and wooden cover engraving.",
    price: "$16.99",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop",
    platform: "amazon",
    link: "https://www.amazon.com",
    category: "Stationery",
  },
];

export const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
