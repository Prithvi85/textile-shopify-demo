"use client";

import React from "react";
import { Sparkles, Check, Plus } from "lucide-react";
import { formatINR } from "@/data/products";

interface FabricGuideProps {
  onAddSwatchKit: () => void;
}

const GUIDE_CARDS = [
  {
    weight: "Lightweight (90–140 GSM)",
    title: "Summer Apparel & Layering",
    fabrics: "Handloom Cotton, Muslin",
    bestFor: "Breathable kurtas, relaxed shirts, baby linen, and airy table runners.",
  },
  {
    weight: "Medium (150–210 GSM)",
    title: "Year-Round Tailoring & Throws",
    fabrics: "Khadi, Raw Silk, Flax Linen",
    bestFor: "Structured jackets, festive sarees, sofa throws, and crisp bedding.",
  },
  {
    weight: "Heavyweight (220–300+ GSM)",
    title: "Upholstery & Accent Pieces",
    fabrics: "Dobby Jacquard, Merino Wool",
    bestFor: "Cushion covers, heirloom shawls, drapes, and tactile home accents.",
  },
];

export function FabricGuide({ onAddSwatchKit }: FabricGuideProps) {
  return (
    <section
      id="fabric-guide"
      className="border-t border-[#E7E5E4] bg-white/60 py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Guide Info */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9A3412]">
                Fabric Guide
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] mt-1.5">
                Understanding GSM &amp; Weave
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] mt-2 leading-relaxed max-w-2xl">
                GSM (grams per square meter) measures fabric density and drape.
                Use this quick guide to choose the right textile for apparel or
                home furnishing projects.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {GUIDE_CARDS.map((card) => (
                <div
                  key={card.weight}
                  className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E5E4] space-y-2"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9A3412]">
                    {card.weight}
                  </p>
                  <h3 className="font-serif text-base font-medium text-[#1C1917]">
                    {card.title}
                  </h3>
                  <p className="text-xs font-medium text-[#1C1917]/80">
                    {card.fabrics}
                  </p>
                  <p className="text-xs text-[#78716C] leading-relaxed">
                    {card.bestFor}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Swatch Kit Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#1C1917] text-[#FAF8F5] p-6 sm:p-8 border border-[#292524] shadow-lg space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9A3412]/25 text-[#FDBA74] text-[10px] font-medium uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                Feel Before You Order
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium">
                  The Complete Swatch Kit
                </h3>
                <p className="text-sm text-[#A8A29E] mt-2 leading-relaxed">
                  Receive physical cuttings of all 8 signature weaves with GSM
                  cards and natural dye notes—delivered in a reusable muslin
                  pouch.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-[#E7E5E4]">
                {[
                  "8 physical handloom swatches (4\" × 4\" each)",
                  "Includes ₹299 store credit on your first fabric order",
                  "Free Pan-India letter dispatch",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FDBA74] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#292524]">
                <div>
                  <span className="text-2xl font-semibold">
                    {formatINR(299)}
                  </span>
                  <span className="block text-[11px] text-[#A8A29E]">
                    Fully redeemable
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onAddSwatchKit}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#9A3412] text-[#FAF8F5] text-xs sm:text-sm font-medium hover:bg-[#B45309] transition-colors shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Swatch Kit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
