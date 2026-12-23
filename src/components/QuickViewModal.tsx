"use client";

import React, { useState, useEffect } from "react";
import { X, Check, MapPin, Ruler, Sparkles, ShoppingBag } from "lucide-react";
import { Product, Swatch, formatINR } from "@/data/products";
import { FabricSwatchVisual } from "./FabricSwatchVisual";

interface QuickViewModalProps {
  product: Product | null;
  initialSwatch: Swatch | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    swatch: Swatch,
    sizeLabel: string,
    unitPrice: number
  ) => void;
}

export function QuickViewModal({
  product,
  initialSwatch,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedSwatch, setSelectedSwatch] = useState<Swatch | null>(null);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);

  useEffect(() => {
    if (product) {
      setSelectedSwatch(initialSwatch || product.swatches[0]);
      setSelectedSizeIndex(0);
    }
  }, [product, initialSwatch]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (product) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product || !selectedSwatch) return null;

  const activeSize = product.sizes[selectedSizeIndex] || product.sizes[0];
  const calculatedPrice = Math.round(product.basePrice * activeSize.multiplier);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1917]/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF8F5] rounded-2xl border border-[#E7E5E4] shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#FAF8F5]/90 border border-[#E7E5E4] text-[#1C1917] flex items-center justify-center hover:bg-[#1C1917] hover:text-[#FAF8F5] transition-colors"
          aria-label="Close quick view"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Fabric Visual */}
        <div className="md:col-span-5 relative min-h-[280px] md:min-h-full">
          <FabricSwatchVisual
            texture={product.texture}
            swatch={selectedSwatch}
            className="w-full h-full min-h-[280px] md:rounded-l-2xl"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#1C1917]/85 text-[#FAF8F5] text-[10px] font-medium uppercase tracking-wider">
              {product.badge}
            </span>
          )}
        </div>

        {/* Right Details */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A3412]">
              {product.category} • {product.gsmTag}
            </p>
            <h2
              id="quick-view-title"
              className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] mt-1"
            >
              {product.name}
            </h2>
            <p className="text-sm text-[#78716C] mt-1">{product.fabricType}</p>
            <div className="text-2xl font-semibold text-[#1C1917] mt-3">
              {formatINR(calculatedPrice)}
              <span className="text-xs font-normal text-[#78716C] ml-2">
                incl. all taxes
              </span>
            </div>
          </div>

          <p className="text-sm text-[#57534E] leading-relaxed">
            {product.description}
          </p>

          {/* Swatch Selector */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-[#1C1917] uppercase tracking-wider">
                Shade
              </span>
              <span className="text-[#78716C]">{selectedSwatch.name}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {product.swatches.map((swatch) => {
                const isSelected = swatch.name === selectedSwatch.name;
                return (
                  <button
                    key={swatch.name}
                    type="button"
                    onClick={() => setSelectedSwatch(swatch)}
                    className={`w-8 h-8 rounded-full transition-all ${
                      isSelected
                        ? "ring-2 ring-offset-2 ring-[#9A3412] scale-105"
                        : "ring-1 ring-black/15 hover:scale-105"
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                    title={swatch.name}
                    aria-label={`Select shade ${swatch.name}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Yardage / Size Selector */}
          <div>
            <span className="block text-xs font-semibold text-[#1C1917] uppercase tracking-wider mb-2">
              Yardage / Size
            </span>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((size, idx) => {
                const isSelected = idx === selectedSizeIndex;
                return (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSelectedSizeIndex(idx)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                      isSelected
                        ? "bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]"
                        : "bg-white text-[#1C1917] border-[#E7E5E4] hover:border-[#9A3412]"
                    }`}
                  >
                    {size.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Weave Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 border-y border-[#E7E5E4] text-xs">
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" />
              <div>
                <p className="text-[#78716C]">Weave</p>
                <p className="font-medium text-[#1C1917]">{product.weave}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" />
              <div>
                <p className="text-[#78716C]">Origin</p>
                <p className="font-medium text-[#1C1917]">{product.origin}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Ruler className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" />
              <div>
                <p className="text-[#78716C]">Width / Dim</p>
                <p className="font-medium text-[#1C1917]">{product.width}</p>
              </div>
            </div>
          </div>

          {/* Care Instructions */}
          <div>
            <h4 className="text-xs font-semibold text-[#1C1917] uppercase tracking-wider mb-2">
              Care Instructions
            </h4>
            <ul className="space-y-1.5">
              {product.careInstructions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-[#57534E]"
                >
                  <Check className="w-3.5 h-3.5 text-[#9A3412] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <button
            type="button"
            onClick={() => {
              onAddToCart(product, selectedSwatch, activeSize.label, calculatedPrice);
              onClose();
            }}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#1C1917] text-[#FAF8F5] text-sm font-medium tracking-wide hover:bg-[#9A3412] transition-colors shadow-sm mt-1"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart — {formatINR(calculatedPrice)}
          </button>
        </div>
      </div>
    </div>
  );
}
