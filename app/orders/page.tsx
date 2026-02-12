"use client";

import Link from "next/link";
import Image from "next/image";
import { products } from "../data/products";
import { formatCurrency } from "../data/products";

// Sample order data for demo purposes
const sampleOrders = [
  {
    id: "ORD-001",
    date: "February 10, 2026",
    total: 4584,
    status: "Delivered",
    items: [
      { productId: products[0].id, quantity: 2 },
      { productId: products[3].id, quantity: 1 },
    ],
  },
  {
    id: "ORD-002",
    date: "February 5, 2026",
    total: 2095,
    status: "In Transit",
    items: [{ productId: products[1].id, quantity: 1 }],
  },
  {
    id: "ORD-003",
    date: "January 28, 2026",
    total: 7098,
    status: "Delivered",
    items: [
      { productId: products[5].id, quantity: 1 },
      { productId: products[6].id, quantity: 1 },
    ],
  },
];

export default function OrdersPage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Your Orders</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Order Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-center">
            <span className="text-gray-700 font-medium">
              {sampleOrders.length} orders placed
            </span>
            <div className="flex gap-2 ml-auto">
              <select className="border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff9900]">
                <option>Last 30 days</option>
                <option>Last 3 months</option>
                <option>Last 6 months</option>
                <option>2026</option>
                <option>2025</option>
              </select>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {sampleOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-lg shadow-sm overflow-hidden"
            >
              {/* Order Header */}
              <div className="bg-gray-50 px-6 py-4 border-b">
                <div className="flex flex-wrap gap-4 justify-between items-center">
                  <div className="flex flex-wrap gap-6 text-sm">
                    <div>
                      <div className="text-gray-500 uppercase text-xs">
                        Order Placed
                      </div>
                      <div className="text-gray-900">{order.date}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 uppercase text-xs">
                        Total
                      </div>
                      <div className="text-gray-900">
                        ${formatCurrency(order.total)}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-500 uppercase text-xs">
                        Ship To
                      </div>
                      <div className="text-blue-600 hover:text-blue-800 hover:underline cursor-pointer">
                        John Doe
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-500 text-xs">
                      ORDER # {order.id}
                    </div>
                    <div className="flex gap-3 text-sm text-blue-600">
                      <button className="hover:text-blue-800 hover:underline">
                        View order details
                      </button>
                      <span className="text-gray-300">|</span>
                      <button className="hover:text-blue-800 hover:underline">
                        Invoice
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="px-6 py-4">
                <div
                  className={`text-lg font-medium mb-4 ${
                    order.status === "Delivered"
                      ? "text-green-600"
                      : "text-blue-600"
                  }`}
                >
                  {order.status}
                </div>

                {order.items.map((item) => {
                  const product = products.find(
                    (p) => p.id === item.productId
                  );
                  if (!product) return null;

                  return (
                    <div
                      key={item.productId}
                      className="flex gap-4 py-4 border-b last:border-b-0"
                    >
                      <div className="relative w-20 h-20 flex-shrink-0">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <div className="flex-grow">
                        <Link
                          href="#"
                          className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
                        >
                          {product.name}
                        </Link>
                        <p className="text-sm text-gray-600 mt-1">
                          Qty: {item.quantity}
                        </p>
                        <div className="flex gap-3 mt-2">
                          <button className="px-4 py-1.5 border border-gray-300 rounded-full text-sm hover:bg-gray-50 transition-colors">
                            Buy it again
                          </button>
                          <button className="px-4 py-1.5 border border-gray-300 rounded-full text-sm hover:bg-gray-50 transition-colors">
                            View your item
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button className="px-4 py-1.5 bg-[#ff9900] hover:bg-[#e68a00] text-white text-sm rounded-full transition-colors">
                          Track package
                        </button>
                        <button className="px-4 py-1.5 border border-gray-300 rounded-full text-sm hover:bg-gray-50 transition-colors">
                          Return items
                        </button>
                        <button className="px-4 py-1.5 border border-gray-300 rounded-full text-sm hover:bg-gray-50 transition-colors">
                          Write a review
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (shown when no orders) */}
        {sampleOrders.length === 0 && (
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
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              No orders yet
            </h2>
            <p className="text-gray-600 mb-6">
              You haven&apos;t placed any orders yet. Start shopping to see your
              orders here.
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-[#ff9900] hover:bg-[#e68a00] text-white font-medium rounded-full transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
