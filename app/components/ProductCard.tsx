"use client";

import { useState } from "react";
import Image from "next/image";
import { Product } from "../types";
import { formatCurrency } from "../data/products";
import { useCart } from "../context/CartContext";
import StarRating from "./StarRating";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [showAddedMessage, setShowAddedMessage] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    setShowAddedMessage(true);
    setTimeout(() => setShowAddedMessage(false), 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col">
      {/* Product Image */}
      <div className="relative w-full h-48 mb-4 flex items-center justify-center">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Product Name */}
      <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 min-h-[2.5rem]">
        {product.name}
      </h3>

      {/* Rating */}
      <div className="mb-2">
        <StarRating rating={product.rating.stars} count={product.rating.count} />
      </div>

      {/* Price */}
      <p className="text-lg font-bold text-gray-900 mb-4">
        ${formatCurrency(product.priceCents)}
      </p>

      {/* Quantity Selector */}
      <div className="mb-3">
        <select
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#ff9900] focus:border-transparent"
        >
          {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
            <option key={num} value={num}>
              Qty: {num}
            </option>
          ))}
        </select>
      </div>

      {/* Spacer */}
      <div className="flex-grow" />

      {/* Added Message */}
      <div
        className={`flex items-center gap-2 mb-2 text-green-600 text-sm transition-opacity duration-300 ${
          showAddedMessage ? "opacity-100" : "opacity-0"
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
        Added to cart
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className="w-full py-2 px-4 bg-[#ff9900] hover:bg-[#e68a00] text-white font-medium rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#ff9900] focus:ring-offset-2"
      >
        Add to Cart
      </button>
    </div>
  );
}
