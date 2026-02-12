export interface Product {
  id: string;
  name: string;
  image: string;
  rating: {
    stars: number;
    count: number;
  };
  priceCents: number;
  keywords: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
  deliveryOptionId: string;
}

export interface DeliveryOption {
  id: string;
  deliveryDays: number;
  priceCents: number;
}
