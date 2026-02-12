"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#131921] text-white mt-auto">
      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="w-full py-4 bg-[#37475a] hover:bg-[#485769] text-sm transition-colors"
      >
        Back to top
      </button>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1 */}
          <div>
            <h4 className="font-semibold mb-4">Get to Know Us</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  About RevVox
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Press Releases
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Investor Relations
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-semibold mb-4">Make Money with Us</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Sell on RevVox
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Become an Affiliate
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Advertise Your Products
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Self-Publish with Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-semibold mb-4">Payment Options</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  RevVox Rewards Card
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Shop with Points
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Gift Cards
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Currency Converter
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="font-semibold mb-4">Let Us Help You</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Your Account
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-white hover:underline">
                  Your Orders
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Shipping Rates & Policies
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Returns & Replacements
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Help
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <Link href="/" className="text-xl font-bold text-[#ff9900]">
              RevVox
            </Link>
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} RevVox. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
