"use client";

import React, { useState, useEffect } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, CheckCircle2 } from "lucide-react";
import {
  FREE_SHIPPING_THRESHOLD,
  FabricTexture,
  Swatch,
  formatINR,
} from "@/data/products";
import { FabricSwatchVisual } from "./FabricSwatchVisual";

export interface CartItem {
  key: string; // productId + swatchName + sizeLabel
  productId: string;
  name: string;
  texture: FabricTexture;
  swatch: Swatch;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      setCheckedOut(false);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearCart();
    }, 400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div
        className="w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#E7E5E4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E7E5E4]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#1C1917] stroke-[1.6]" />
            <h2 className="font-serif text-xl font-medium text-[#1C1917]">
              Your Loom Bag
            </h2>
            <span className="text-xs text-[#78716C]">
              ({items.reduce((sum, i) => sum + i.quantity, 0)})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#1C1917] hover:bg-[#E7E5E4]/60 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        {!checkedOut && (
          <div className="px-6 py-3.5 bg-white/80 border-b border-[#E7E5E4]">
            <div className="flex items-center gap-2 text-xs font-medium text-[#1C1917]">
              <Truck className="w-4 h-4 text-[#9A3412] shrink-0" />
              {remainingForFreeShipping > 0 ? (
                <span>
                  Add{" "}
                  <strong className="text-[#9A3412]">
                    {formatINR(remainingForFreeShipping)}
                  </strong>{" "}
                  more for Free Pan-India Shipping
                </span>
              ) : (
                <span className="text-[#166534]">
                  You&apos;ve unlocked Free Pan-India Shipping!
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 w-full bg-[#E7E5E4] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#9A3412] rounded-full transition-all duration-500"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#166534]/10 text-[#166534] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                Demo Checkout Complete
              </h3>
              <p className="text-sm text-[#57534E] max-w-xs leading-relaxed">
                This is an interactive Shopify Basic Plan storefront demo by{" "}
                <strong>PSDigiLabs</strong>. On a live store, customers proceed
                directly to secure Shopify Checkout with UPI, Cards & COD.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded-full bg-[#1C1917] text-[#FAF8F5] text-xs font-medium tracking-wide hover:bg-[#9A3412] transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#E7E5E4]/60 text-[#78716C] flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 stroke-[1.5]" />
              </div>
              <h3 className="font-serif text-xl text-[#1C1917]">
                Your bag is empty
              </h3>
              <p className="text-sm text-[#78716C] max-w-xs">
                Explore handcrafted cottons, raw mulberry silks, and natural
                indigo textiles to add to your order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded-full border border-[#1C1917]/20 text-xs font-medium text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF8F5] transition-colors"
              >
                Explore Fabrics
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E7E5E4]">
              {items.map((item) => (
                <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                  <div className="w-20 h-24 rounded-xl overflow-hidden border border-[#E7E5E4] shrink-0">
                    <FabricSwatchVisual
                      texture={item.texture}
                      swatch={item.swatch}
                      compact
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-serif text-sm font-medium text-[#1C1917]">
                          {item.name}
                        </h4>
                        <p className="text-[11px] text-[#78716C] mt-0.5">
                          {item.swatch.name} • {item.sizeLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        className="text-[#78716C] hover:text-[#9A3412] transition-colors p-1"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#E7E5E4] rounded-full bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          className="p-1.5 text-[#1C1917] hover:text-[#9A3412] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-[#1C1917]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          className="p-1.5 text-[#1C1917] hover:text-[#9A3412] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#1C1917]">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="border-t border-[#E7E5E4] bg-white px-6 py-5 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#78716C]">Subtotal</span>
                <span className="font-semibold text-[#1C1917]">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#78716C]">
                <span>Shipping</span>
                <span>
                  {remainingForFreeShipping === 0
                    ? "FREE"
                    : "Calculated at checkout"}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-full bg-[#1C1917] text-[#FAF8F5] text-sm font-medium tracking-wide hover:bg-[#9A3412] transition-colors shadow-sm"
            >
              Proceed to Checkout
            </button>
            <p className="text-[11px] text-center text-[#78716C]">
              UPI, Cards & Cash on Delivery supported
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
