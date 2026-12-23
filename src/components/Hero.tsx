"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section
      id="collections"
      className="relative overflow-hidden border-b border-[#E7E5E4] bg-[#FAF8F5] fabric-grain"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E7E5E4] bg-white/80 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A3412]">
              <Sparkles className="w-3.5 h-3.5" />
              Seasonal Handloom Edit &apos;26
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-tight text-[#1C1917]">
              Woven by hand, tailored for{" "}
              <span className="italic text-[#9A3412]">quiet luxury.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-xl">
              Discover small-batch Indian textiles—from breathable Bhuj handloom
              cotton and raw mulberry silk to natural indigo percale. Thoughtfully
              sourced directly from master weaving clusters.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1C1917] text-[#FAF8F5] text-sm font-medium tracking-wide hover:bg-[#9A3412] transition-colors shadow-sm"
              >
                Shop Collection
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#fabric-guide"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#1C1917]/25 bg-white/70 text-[#1C1917] text-sm font-medium tracking-wide hover:border-[#9A3412] hover:text-[#9A3412] transition-colors"
              >
                Explore Swatches
              </a>
            </div>

            {/* Subtle Shopify Basic Plan highlight */}
            <div className="pt-6 border-t border-[#E7E5E4] flex flex-wrap gap-x-8 gap-y-2 text-xs text-[#78716C]">
              <div>
                <span className="font-semibold text-[#1C1917]">120+</span> Artisan Looms
              </div>
              <div>
                <span className="font-semibold text-[#1C1917]">100%</span> Natural Fibers
              </div>
              <div>
                <span className="font-semibold text-[#1C1917]">48h</span> Pan-India Dispatch
              </div>
            </div>
          </div>

          {/* Editorial Layered Fabric Visuals */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7">
                <div className="relative rounded-2xl overflow-hidden border border-[#E7E5E4] shadow-md aspect-[4/5]">
                  <img
                    src="/images/hero-terracotta.jpg"
                    alt="Terracotta block-printed Indian flax linen fabric"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-[#FAF8F5]/90 backdrop-blur-xs px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase text-[#1C1917] shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-[#9A3412] border border-black/15" />
                    Terracotta Block Print
                  </div>
                </div>
              </div>
              <div className="col-span-5 space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-[#E7E5E4] shadow-sm aspect-square">
                  <img
                    src="/images/hero-silk.jpg"
                    alt="Champagne gold raw mulberry silk fabric"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-[#FAF8F5]/90 backdrop-blur-xs px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase text-[#1C1917] shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-[#C8A97E] border border-black/15" />
                    Champagne Silk
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-[#E7E5E4] shadow-sm aspect-[4/3]">
                  <img
                    src="/images/hero-indigo.jpg"
                    alt="Deep Bagru natural indigo dyed cotton fabric"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-[#FAF8F5]/90 backdrop-blur-xs px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase text-[#1C1917] shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-[#1E3A5F] border border-black/15" />
                    Bagru Indigo
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
