import { Product } from "../types";

export const products: Product[] = [
  {
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
    image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=400&h=400&fit=crop",
    rating: {
      stars: 4.5,
      count: 87,
    },
    priceCents: 1090,
    keywords: ["socks", "sports", "apparel"],
  },
  {
    id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    name: "Intermediate Size Basketball",
    image: "https://images.unsplash.com/photo-1494199505258-5f95387f933c?w=400&h=400&fit=crop",
    rating: {
      stars: 4,
      count: 127,
    },
    priceCents: 2095,
    keywords: ["sports", "basketball"],
  },
  {
    id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
    name: "Adults Plain Cotton T-Shirt - 2 Pack",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    rating: {
      stars: 4.5,
      count: 56,
    },
    priceCents: 799,
    keywords: ["tshirts", "apparel", "men"],
  },
  {
    id: "54e0eccd-8f36-462b-b68a-8182611d9add",
    name: "Black 2-Slot Toaster - Vintage Design",
    image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&h=400&fit=crop",
    rating: {
      stars: 5,
      count: 2197,
    },
    priceCents: 1899,
    keywords: ["toaster", "kitchen", "appliances"],
  },
  {
    id: "3ebe75dc-64d2-4137-8860-1f5a963e534b",
    name: "6 Piece White Dinner Plate Set",
    image: "https://images.unsplash.com/photo-1603199506016-5d54ebf51b10?w=400&h=400&fit=crop",
    rating: {
      stars: 4,
      count: 37,
    },
    priceCents: 2067,
    keywords: ["plates", "kitchen", "dining"],
  },
  {
    id: "8c9c52b5-5a19-4bcb-a5d1-158a74287c53",
    name: "6-Piece Nonstick Baking Cookware Set",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
    rating: {
      stars: 4.5,
      count: 175,
    },
    priceCents: 3499,
    keywords: ["baking", "cookware", "kitchen"],
  },
  {
    id: "dd82ca78-a18b-4e2a-9250-31e67412f98d",
    name: "Plain Hooded Sweatshirt",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
    rating: {
      stars: 4.5,
      count: 317,
    },
    priceCents: 2400,
    keywords: ["hoodies", "apparel", "mens"],
  },
  {
    id: "77a845b1-16ed-4eac-bdf9-5b591882113d",
    name: "Luxury Throw Blanket",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop",
    rating: {
      stars: 4.5,
      count: 78,
    },
    priceCents: 4599,
    keywords: ["blanket", "home", "bedroom"],
  },
  {
    id: "3fdfe8d6-9a15-4979-b459-585b0d0545b9",
    name: "Women's Chiffon Beachwear Cover Up",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=400&fit=crop",
    rating: {
      stars: 4.5,
      count: 235,
    },
    priceCents: 2070,
    keywords: ["beachwear", "apparel", "womens"],
  },
  {
    id: "58b4fc92-e98c-42aa-8c55-b6b79996769a",
    name: "Round Sunglasses",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop",
    rating: {
      stars: 4.5,
      count: 89,
    },
    priceCents: 1599,
    keywords: ["sunglasses", "accessories"],
  },
  {
    id: "5968897c-4d27-4872-89f6-5bcb052746d7",
    name: "Men's Slim-Fit Summer Shorts",
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=400&fit=crop",
    rating: {
      stars: 4,
      count: 160,
    },
    priceCents: 1699,
    keywords: ["shorts", "apparel", "mens"],
  },
  {
    id: "aad29d11-ea98-41ee-9285-b916638cac4a",
    name: "Electric Kettle - Stainless Steel",
    image: "https://images.unsplash.com/photo-1594213114663-d94db9b66277?w=400&h=400&fit=crop",
    rating: {
      stars: 5,
      count: 846,
    },
    priceCents: 3074,
    keywords: ["kettle", "kitchen", "appliances"],
  },
];

export function getProduct(productId: string): Product | undefined {
  return products.find((product) => product.id === productId);
}

export function formatCurrency(priceCents: number): string {
  return (priceCents / 100).toFixed(2);
}
