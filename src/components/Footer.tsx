"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Mail } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="bg-[#1C1917] text-[#FAF8F5] border-t border-[#292524]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Newsletter */}
          <div className="md:col-span-5 space-y-5">
            <h2 className="font-serif text-2xl tracking-[0.18em] font-semibold">
              KALA LOOM
            </h2>
            <p className="text-sm text-[#A8A29E] leading-relaxed max-w-sm">
              Handcrafted Indian textiles woven in small batches. Join our loom
              notes for seasonal drops, natural dye stories, and private swatch
              previews.
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 text-sm text-[#86EFAC] bg-[#166534]/20 border border-[#166534]/40 px-4 py-2.5 rounded-full">
                <Check className="w-4 h-4" />
                Thank you for joining the Kala Loom journal.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-2.5 max-w-sm"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 rounded-full bg-[#292524] border border-[#44403C] text-sm text-[#FAF8F5] placeholder:text-[#78716C] focus:outline-none focus:border-[#9A3412]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#9A3412] text-[#FAF8F5] text-sm font-medium hover:bg-[#B45309] transition-colors shrink-0"
                >
                  Join
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A8A29E]">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E7E5E4]">
              <li>
                <a href="#shop" className="hover:text-[#FDBA74] transition-colors">
                  All Fabrics
                </a>
              </li>
              <li>
                <a href="#shop" className="hover:text-[#FDBA74] transition-colors">
                  Apparel Yardage
                </a>
              </li>
              <li>
                <a href="#shop" className="hover:text-[#FDBA74] transition-colors">
                  Home Furnishing
                </a>
              </li>
              <li>
                <a href="#shop" className="hover:text-[#FDBA74] transition-colors">
                  Silk & Festive
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A8A29E]">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E7E5E4]">
              <li>
                <a href="#trust" className="hover:text-[#FDBA74] transition-colors">
                  Fabric Care Guide
                </a>
              </li>
              <li>
                <a href="#trust" className="hover:text-[#FDBA74] transition-colors">
                  Shipping & COD Policy
                </a>
              </li>
              <li>
                <a href="#trust" className="hover:text-[#FDBA74] transition-colors">
                  7-Day Returns
                </a>
              </li>
              <li>
                <a href="#footer" className="hover:text-[#FDBA74] transition-colors">
                  Wholesale & Swatches
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A8A29E]">
              Connect
            </h3>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#292524] border border-[#44403C] flex items-center justify-center text-[#E7E5E4] hover:border-[#9A3412] hover:text-[#FDBA74] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#292524] border border-[#44403C] flex items-center justify-center text-[#E7E5E4] hover:border-[#9A3412] hover:text-[#FDBA74] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="mailto:hello@kalaloom.demo"
                aria-label="Email"
                className="w-9 h-9 rounded-full bg-[#292524] border border-[#44403C] flex items-center justify-center text-[#E7E5E4] hover:border-[#9A3412] hover:text-[#FDBA74] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#292524] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78716C]">
          <p>© 2026 Kala Loom. All rights reserved.</p>
          <p className="tracking-wide">
            Interactive Demo by{" "}
            <span className="text-[#E7E5E4] font-medium">PSDigiLabs</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
