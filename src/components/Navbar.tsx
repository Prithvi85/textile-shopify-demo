"use client";

import React, { useState } from "react";
import { ShoppingBag, Search, Menu, X } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function Navbar({
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Shop", href: "#shop" },
    { label: "Collections", href: "#collections" },
    { label: "Fabric Guide", href: "#fabric-guide" },
    { label: "About", href: "#footer" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Sticky Announcement Bar */}
      <div className="bg-[#1C1917] text-[#FAF8F5] text-center py-2 px-4 text-[11px] sm:text-xs tracking-[0.06em] font-medium">
        <span>Free Shipping on Orders Over ₹2,499</span>
        <span className="mx-2 text-[#9A3412]">|</span>
        <span>Cash on Delivery Available</span>
      </div>

      {/* Main Navbar */}
      <nav className="bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E7E5E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 -ml-2 text-[#1C1917] hover:text-[#9A3412] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Brand Wordmark */}
            <a
              href="#"
              className="font-serif text-xl sm:text-2xl tracking-[0.18em] font-semibold text-[#1C1917] hover:text-[#9A3412] transition-colors"
            >
              KALA LOOM
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-[#1C1917]/80 hover:text-[#9A3412] transition-colors tracking-wide"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Utility Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                className="p-2 text-[#1C1917] hover:text-[#9A3412] transition-colors rounded-full hover:bg-[#E7E5E4]/50"
                aria-label="Search fabrics"
              >
                <Search className="w-5 h-5 stroke-[1.6]" />
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                className="relative p-2 text-[#1C1917] hover:text-[#9A3412] transition-colors rounded-full hover:bg-[#E7E5E4]/50"
                aria-label="Open shopping cart"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.6]" />
                {cartCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#9A3412] text-[#FAF8F5] text-[10px] font-semibold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Expandable Search Bar */}
          {searchOpen && (
            <div className="pb-4 pt-1">
              <div className="relative max-w-xl mx-auto">
                <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search silk, handloom cotton, linen, indigo..."
                  autoFocus
                  className="w-full pl-10 pr-10 py-2.5 bg-white border border-[#E7E5E4] rounded-full text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#9A3412] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#1C1917]"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Mobile Drawer Links */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-[#E7E5E4] py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-[#1C1917] hover:text-[#9A3412] py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
