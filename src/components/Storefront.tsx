"use client";

import React, { useMemo, useState } from "react";
import { Check } from "lucide-react";
import {
  CATEGORIES,
  Category,
  PRODUCTS,
  Product,
  Swatch,
} from "@/data/products";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { TrustStrip } from "./TrustStrip";
import { ProductCard } from "./ProductCard";
import { QuickViewModal } from "./QuickViewModal";
import { CartDrawer, CartItem } from "./CartDrawer";
import { Footer } from "./Footer";
import { FabricGuide } from "./FabricGuide";
import { WhatsAppButton } from "./WhatsAppButton";

export function Storefront() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<{
    product: Product | null;
    swatch: Swatch | null;
  }>({ product: null, swatch: null });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.fabricType.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.gsmTag.toLowerCase().includes(query) ||
        product.origin.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2400);
  };

  const handleAddToCart = (
    product: Product,
    swatch: Swatch,
    sizeLabel: string,
    unitPrice: number
  ) => {
    const key = `${product.id}__${swatch.name}__${sizeLabel}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          texture: product.texture,
          swatch,
          sizeLabel,
          unitPrice,
          quantity: 1,
        },
      ];
    });
    showToast(`Added ${product.name} (${swatch.name}, ${sizeLabel})`);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleAddSwatchKit = () => {
    const key = "kala-loom-swatch-kit";
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: "swatch-kit",
          name: "Complete 8-Weave Swatch Kit",
          texture: "blockprint",
          swatch: {
            name: "Assorted Natural Dyes",
            hex: "#9A3412",
            secondaryHex: "#6D240B",
          },
          sizeLabel: "8 Swatches",
          unitPrice: 299,
          quantity: 1,
        },
      ];
    });
    showToast("Added Complete 8-Weave Swatch Kit to your bag");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        <Hero />

        <TrustStrip />

        {/* Featured Product Grid */}
        <section
          id="shop"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9A3412]">
                Curated Weaves
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] mt-1.5">
                Featured Textiles
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter textiles by category"
            >
              {CATEGORIES.map((category) => {
                const isActive = category === selectedCategory;
                const handleAddSwatchKit = () => {
    const key = "kala-loom-swatch-kit";
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: "swatch-kit",
          name: "Complete 8-Weave Swatch Kit",
          texture: "blockprint",
          swatch: {
            name: "Assorted Natural Dyes",
            hex: "#9A3412",
            secondaryHex: "#6D240B",
          },
          sizeLabel: "8 Swatches",
          unitPrice: 299,
          quantity: 1,
        },
      ];
    });
    showToast("Added Complete 8-Weave Swatch Kit to your bag");
  };

  return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors border ${
                      isActive
                        ? "bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]"
                        : "bg-white text-[#57534E] border-[#E7E5E4] hover:border-[#9A3412] hover:text-[#9A3412]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-[#E7E5E4] rounded-2xl bg-white/50">
              <p className="font-serif text-xl text-[#1C1917]">
                No fabrics match your search
              </p>
              <p className="text-sm text-[#78716C] mt-1">
                Try clearing your filter or searching for &ldquo;silk&rdquo;,
                &ldquo;linen&rdquo;, or &ldquo;indigo&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 px-5 py-2 rounded-full bg-[#1C1917] text-[#FAF8F5] text-xs font-medium hover:bg-[#9A3412] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={(prod, swatch) =>
                    setQuickView({ product: prod, swatch })
                  }
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>

        <FabricGuide onAddSwatchKit={handleAddSwatchKit} />
      </main>

      <Footer />

      <WhatsAppButton />

      {/* Product Quick-View Modal */}
      <QuickViewModal
        product={quickView.product}
        initialSwatch={quickView.swatch}
        onClose={() => setQuickView({ product: null, swatch: null })}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Subtle Added-to-Cart Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-[#1C1917] text-[#FAF8F5] text-xs sm:text-sm font-medium shadow-xl border border-white/10"
        >
          <span className="w-5 h-5 rounded-full bg-[#9A3412] flex items-center justify-center shrink-0">
            <Check className="w-3 h-3" />
          </span>
          <span className="truncate max-w-[260px] sm:max-w-sm">
            {toastMessage}
          </span>
        </div>
      )}
    </div>
  );
}
