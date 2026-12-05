
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
  image: string;
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
     image: "/Shipyard/products/wave-runner.jpg",
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
    image: "/Shipyard/products/earbuds.jpeg",
  },
  {
    id: "nova-watch",
    name: "Nova Watch",
    tagline: "A smart watch for everyday adventures.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#55b99a",
    description:
      "A modern smartwatch with activity tracking and a bright display.",
    specs: ["Activity tracking", "Bright display", "Long battery life", "Water resistant"],
     image: "/Shipyard/products/watch.jpeg",
  },
  {
    id: "orbit-speaker",
    name: "Orbit Speaker",
    tagline: "Portable sound that fills every room.",
    price: 149,
    category: "Audio",
    emoji: "🔊",
    accent: "#ff9b62",
    description:
      "A compact wireless speaker with clear and powerful sound.",
    specs: ["Bluetooth connectivity", "Portable design", "Rich sound", "USB-C charging"],
    image: "/Shipyard/products/speaker.jpeg",
  },
  {
    id: "pixel-camera",
    name: "Pixel Camera",
    tagline: "Capture your everyday moments.",
    price: 299,
    category: "Gadgets",
    emoji: "📷",
    accent: "#e47791",
    description:
      "A compact digital camera designed for simple everyday photography.",
    specs: ["Digital zoom", "HD video", "Compact body", "Rechargeable battery"],
    image: "/Shipyard/products/camera.avif",
  },
  {
    id: "street-sneakers",
    name: "Street Sneakers",
    tagline: "Everyday style meets comfort.",
    price: 119,
    category: "Sneakers",
    emoji: "👟",
    accent: "#d6a84e",
    description:
      "Comfortable sneakers designed for casual everyday wear.",
    specs: ["Soft lining", "Rubber sole", "Lightweight design", "Unisex sizing"],
    image: "/Shipyard/products/street-sneakers.jpeg",
  },
];

// Find a product using its ID
export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
