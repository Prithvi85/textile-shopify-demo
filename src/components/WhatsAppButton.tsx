"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919999999999?text=Hi%20Kala%20Loom%2C%20I%20would%20like%20help%20choosing%20a%20fabric."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp for order support"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1C1917] text-[#FAF8F5] shadow-lg border border-white/10 hover:bg-[#9A3412] transition-all duration-300 group"
    >
      <MessageCircle className="w-5 h-5 text-[#86EFAC] group-hover:text-[#FAF8F5] transition-colors shrink-0" />
      <span className="hidden sm:inline text-xs font-medium tracking-wide">
        WhatsApp Support
      </span>
    </a>
  );
}
