"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "../context/CartContext";
import { getProduct, formatCurrency } from "../data/products";
import {
  deliveryOptions,
  getDeliveryOption,
  calculateDeliveryDate,
} from "../data/deliveryOptions";

export default function CheckoutPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    updateDeliveryOption,
    getCartQuantity,
  } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const cartQuantity = getCartQuantity();

  // Calculate totals
  const calculateProductTotal = () => {
    return cart.reduce((total, item) => {
      const product = getProduct(item.productId);
      if (product) {
        return total + product.priceCents * item.quantity;
      }
      return total;
    }, 0);
  };

  const calculateShippingTotal = () => {
    return cart.reduce((total, item) => {
      const deliveryOption = getDeliveryOption(item.deliveryOptionId);
      return total + deliveryOption.priceCents;
    }, 0);
  };

  const calculateTax = () => {
    return Math.round((calculateProductTotal() + calculateShippingTotal()) * 0.1);
  };

  const calculateOrderTotal = () => {
    return calculateProductTotal() + calculateShippingTotal() + calculateTax();
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    // In a real app, this would submit to a backend
  };

  if (orderPlaced) {
    return (
      <div className="bg-gray-100 min-h-screen py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Thank you for your order!
            </h1>
            <p className="text-gray-600 mb-6">
              Your order has been placed successfully. You will receive a
              confirmation email shortly.
            </p>
            <div className="space-x-4">
              <Link
                href="/orders"
                className="inline-block px-6 py-3 bg-[#ff9900] hover:bg-[#e68a00] text-white font-medium rounded-full transition-colors"
              >
                View Orders
              </Link>
              <Link
                href="/"
                className="inline-block px-6 py-3 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-full transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-gray-100 min-h-screen py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <svg
              className="w-16 h-16 text-gray-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Your cart is empty
            </h1>
            <p className="text-gray-600 mb-6">
              Looks like you haven&apos;t added any items to your cart yet.
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-[#ff9900] hover:bg-[#e68a00] text-white font-medium rounded-full transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Checkout ({cartQuantity} {cartQuantity === 1 ? "item" : "items"})
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Review your order
            </h2>

            {cart.map((item) => {
              const product = getProduct(item.productId);
              if (!product) return null;

              const deliveryOption = getDeliveryOption(item.deliveryOptionId);
              const deliveryDate = calculateDeliveryDate(
                deliveryOption.deliveryDays
              );

              return (
                <div
                  key={item.productId}
                  className="bg-white rounded-lg shadow-sm p-6"
                >
                  <div className="text-green-600 font-medium mb-4">
                    Delivery date: {deliveryDate}
                  </div>

                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-grow">
                      <h3 className="font-medium text-gray-900 mb-1">
                        {product.name}
                      </h3>
                      <p className="text-lg font-bold text-red-700 mb-2">
                        ${formatCurrency(product.priceCents)}
                      </p>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <label className="text-gray-600">Quantity:</label>
                          <select
                            value={item.quantity}
                            onChange={(e) =>
                              updateQuantity(
                                item.productId,
                                Number(e.target.value)
                              )
                            }
                            className="border rounded px-2 py-1"
                          >
                            {Array.from({ length: 10 }, (_, i) => i + 1).map(
                              (num) => (
                                <option key={num} value={num}>
                                  {num}
                                </option>
                              )
                            )}
                          </select>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="text-blue-600 hover:text-blue-800 hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Delivery Options */}
                  <div className="mt-6 pt-4 border-t">
                    <h4 className="font-medium text-gray-900 mb-3">
                      Choose a delivery option:
                    </h4>
                    <div className="space-y-2">
                      {deliveryOptions.map((option) => (
                        <label
                          key={option.id}
                          className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                        >
                          <input
                            type="radio"
                            name={`delivery-${item.productId}`}
                            value={option.id}
                            checked={item.deliveryOptionId === option.id}
                            onChange={() =>
                              updateDeliveryOption(item.productId, option.id)
                            }
                            className="text-[#ff9900] focus:ring-[#ff9900]"
                          />
                          <div>
                            <div className="text-green-600 font-medium">
                              {calculateDeliveryDate(option.deliveryDays)}
                            </div>
                            <div className="text-sm text-gray-600">
                              {option.priceCents === 0
                                ? "FREE Shipping"
                                : `$${formatCurrency(option.priceCents)} - Shipping`}
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Items ({cartQuantity}):
                  </span>
                  <span>${formatCurrency(calculateProductTotal())}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping & handling:</span>
                  <span>${formatCurrency(calculateShippingTotal())}</span>
                </div>
                <div className="flex justify-between border-t pt-3">
                  <span className="text-gray-600">Total before tax:</span>
                  <span>
                    $
                    {formatCurrency(
                      calculateProductTotal() + calculateShippingTotal()
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated tax (10%):</span>
                  <span>${formatCurrency(calculateTax())}</span>
                </div>
                <div className="flex justify-between border-t pt-3 text-lg font-bold text-red-700">
                  <span>Order total:</span>
                  <span>${formatCurrency(calculateOrderTotal())}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                className="w-full mt-6 py-3 bg-[#ff9900] hover:bg-[#e68a00] text-white font-medium rounded-full transition-colors"
              >
                Place your order
              </button>

              <p className="text-xs text-gray-500 mt-4 text-center">
                By placing your order, you agree to RevVox&apos;s{" "}
                <Link href="#" className="text-blue-600 hover:underline">
                  Conditions of Use
                </Link>{" "}
                and{" "}
                <Link href="#" className="text-blue-600 hover:underline">
                  Privacy Notice
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
