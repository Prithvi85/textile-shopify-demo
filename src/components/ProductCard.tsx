"use client";

import React, { useState } from "react";
import { Plus, Eye } from "lucide-react";
import { Product, Swatch, formatINR } from "@/data/products";
import { FabricSwatchVisual } from "./FabricSwatchVisual";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product, selectedSwatch: Swatch) => void;
  onAddToCart: (product: Product, swatch: Swatch, sizeLabel: string, unitPrice: number) => void;
}

export function ProductCard({
  product,
  onQuickView,
  onAddToCart,
}: ProductCardProps) {
  const [selectedSwatchIndex, setSelectedSwatchIndex] = useState(0);
  const activeSwatch = product.swatches[selectedSwatchIndex] || product.swatches[0];
  const defaultSize = product.sizes[0];

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-[#E7E5E4] overflow-hidden hover:border-[#D6D3D1] hover:shadow-md transition-all duration-300">
      {/* Product Visual */}
      <div
        className="relative aspect-[4/5] cursor-pointer overflow-hidden"
        onClick={() => onQuickView(product, activeSwatch)}
      >
        <FabricSwatchVisual
          texture={product.texture}
          swatch={activeSwatch}
          className="w-full h-full transition-transform duration-500 group-hover:scale-105"
        />

        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#1C1917]/85 backdrop-blur-xs text-[#FAF8F5] text-[10px] font-medium uppercase tracking-wider">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product, activeSwatch);
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF8F5]/90 backdrop-blur-xs text-[#1C1917] flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-[#9A3412] hover:text-[#FAF8F5]"
          aria-label={`Quick view ${product.name}`}
        >
          <Eye className="w-4 h-4 stroke-[1.7]" />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#9A3412]">
              {product.gsmTag}
            </p>
            <h3
              onClick={() => onQuickView(product, activeSwatch)}
              className="font-serif text-lg font-medium text-[#1C1917] mt-1 cursor-pointer hover:text-[#9A3412] transition-colors leading-snug"
            >
              {product.name}
            </h3>
          </div>
        </div>

        <p className="text-xs text-[#78716C] mt-1">{product.fabricType}</p>

        {/* Swatch Selector Dots */}
        <div className="flex items-center gap-2 mt-3.5">
          {product.swatches.map((swatch, idx) => {
            const isSelected = idx === selectedSwatchIndex;
            return (
              <button
                key={swatch.name}
                type="button"
                onClick={() => setSelectedSwatchIndex(idx)}
                title={swatch.name}
                aria-label={`Select ${swatch.name} color`}
                className={`w-5 h-5 rounded-full transition-all flex items-center justify-center ${
                  isSelected
                    ? "ring-2 ring-offset-2 ring-[#9A3412] scale-105"
                    : "ring-1 ring-black/15 hover:scale-105"
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
          <span className="text-[11px] text-[#78716C] ml-1 truncate">
            {activeSwatch.name}
          </span>
        </div>

        {/* Price & Quick Add */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#E7E5E4]/80 mt-4">
          <div>
            <span className="text-base font-semibold text-[#1C1917]">
              {formatINR(product.basePrice)}
            </span>
            <span className="text-[11px] text-[#78716C] ml-1">
              / {defaultSize.label}
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              onAddToCart(
                product,
                activeSwatch,
                defaultSize.label,
                product.basePrice
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF8F5] border border-[#1C1917]/20 text-xs font-medium text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF8F5] hover:border-[#1C1917] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
