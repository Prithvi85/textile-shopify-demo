"use client";

import React from "react";
import { Award, Truck, RotateCcw, MessageCircle } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: Award,
    title: "Handcrafted Quality",
    subtitle: "Authentic weaves direct from artisan clusters",
  },
  {
    icon: Truck,
    title: "Fast Pan-India Shipping",
    subtitle: "Dispatched within 48 hours from our studio",
  },
  {
    icon: RotateCcw,
    title: "Easy 7-Day Returns",
    subtitle: "Hassle-free exchanges on unused yardage",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Order Support",
    subtitle: "Styling help & bulk fabric inquiries",
  },
];

export function TrustStrip() {
  return (
    <section id="trust" className="border-y border-[#E7E5E4] bg-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRUST_ITEMS.map(({ icon: Icon, title, subtitle }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#FAF8F5] border border-[#E7E5E4] flex items-center justify-center shrink-0 text-[#9A3412]">
                <Icon className="w-5 h-5 stroke-[1.6]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1C1917]">{title}</h3>
                <p className="text-xs text-[#78716C] mt-1 leading-relaxed">
                  {subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
