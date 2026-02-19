export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  category: string;
  badge?: "Bestseller" | "New" | "Limited";
  imageUrl: string;
  accentColor: string;
};

export const products: Product[] = [
  {
    id: "aurora-headphones",
    name: "Aurora Wireless Headphones",
    slug: "aurora-wireless-headphones",
    price: 189,
    description:
      "Immersive over‑ear sound with hybrid noise cancellation and 40h battery life.",
    category: "Audio",
    badge: "Bestseller",
    imageUrl:
      "https://images.pexels.com/photos/3394664/pexels-photo-3394664.jpeg?auto=compress&cs=tinysrgb&w=1200",
    accentColor: "#38bdf8",
  },
  {
    id: "nebula-watch",
    name: "Nebula Smartwatch Pro",
    slug: "nebula-smartwatch-pro",
    price: 249,
    description:
      "Minimal wrist companion with AMOLED display, health tracking, and 7‑day battery.",
    category: "Wearables",
    badge: "New",
    imageUrl:
      "https://images.pexels.com/photos/27739496/pexels-photo-27739496/free-photo-of-smart-watch-on-a-hand.jpeg?auto=compress&cs=tinysrgb&w=1200",
    accentColor: "#a855f7",
  },
  {
    id: "lumen-speaker",
    name: "Lumen Studio Speaker",
    slug: "lumen-studio-speaker",
    price: 329,
    description:
      "Room‑filling sound with adaptive EQ and subtle ambient lighting for your desk.",
    category: "Audio",
    badge: "Limited",
    imageUrl:
      "https://images.pexels.com/photos/1661090/pexels-photo-1661090.jpeg?auto=compress&cs=tinysrgb&w=1200",
    accentColor: "#22c55e",
  },
  {
    id: "orbit-dock",
    name: "Orbit USB‑C Dock",
    slug: "orbit-usb-c-dock",
    price: 149,
    description:
      "Sleek aluminum docking station with 8 ports, 4K HDMI, and 100W passthrough.",
    category: "Accessories",
    imageUrl:
      "https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=1200",
    accentColor: "#f97316",
  },
  {
    id: "halo-lamp",
    name: "Halo Ambient Lamp",
    slug: "halo-ambient-lamp",
    price: 119,
    description:
      "Soft LED halo lamp with adjustable color temperature for late‑night sessions.",
    category: "Home",
    imageUrl:
      "https://images.pexels.com/photos/27667260/pexels-photo-27667260/free-photo-of-a-desk-lamp-illuminating-a-home-office.jpeg?auto=compress&cs=tinysrgb&w=1200",
    accentColor: "#eab308",
  },
];

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

