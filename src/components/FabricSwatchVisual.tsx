"use client";

import React from "react";
import { FabricTexture, Swatch } from "@/data/products";

interface FabricSwatchVisualProps {
  texture: FabricTexture;
  swatch: Swatch;
  className?: string;
  compact?: boolean;
}

export function FabricSwatchVisual({
  texture,
  swatch,
  className = "",
  compact = false,
}: FabricSwatchVisualProps) {
  const id = React.useId().replace(/:/g, "");

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{
        background: `linear-gradient(135deg, ${swatch.hex} 0%, ${swatch.secondaryHex} 100%)`,
      }}
    >
      <svg
        className="w-full h-full absolute inset-0 opacity-90"
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          {/* Base fine warp & weft */}
          <pattern
            id={`weave-${id}`}
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 5 L 10 5 M 5 0 L 5 10"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
            />
            <path
              d="M 0 2 L 10 2 M 2 0 L 2 10"
              stroke="rgba(28,25,23,0.08)"
              strokeWidth="0.7"
            />
          </pattern>

          {/* Diagonal twill for wool */}
          <pattern
            id={`twill-${id}`}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="12"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2"
            />
            <line
              x1="6"
              y1="0"
              x2="6"
              y2="12"
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="1.5"
            />
          </pattern>

          {/* Block-print botanical motif */}
          <pattern
            id={`block-${id}`}
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="32"
              cy="32"
              r="10"
              fill="none"
              stroke="rgba(255,255,255,0.38)"
              strokeWidth="1.5"
            />
            <path
              d="M32 14 C36 22, 36 22, 32 22 C28 22, 28 22, 32 14 Z M32 50 C36 42, 36 42, 32 42 C28 42, 28 42, 32 50 Z M14 32 C22 28, 22 28, 22 32 C22 36, 22 36, 14 32 Z M50 32 C42 28, 42 28, 42 32 C42 36, 42 36, 50 32 Z"
              fill="rgba(255,255,255,0.28)"
            />
            <circle cx="0" cy="0" r="4" fill="rgba(255,255,255,0.22)" />
            <circle cx="64" cy="0" r="4" fill="rgba(255,255,255,0.22)" />
            <circle cx="0" cy="64" r="4" fill="rgba(255,255,255,0.22)" />
            <circle cx="64" cy="64" r="4" fill="rgba(255,255,255,0.22)" />
          </pattern>

          {/* Jacquard diamond motif */}
          <pattern
            id={`jacquard-${id}`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M20 2 L38 20 L20 38 L2 20 Z"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.6"
            />
            <path
              d="M20 10 L30 20 L20 30 L10 20 Z"
              fill="rgba(255,255,255,0.14)"
            />
            <circle cx="20" cy="20" r="2.2" fill="rgba(255,255,255,0.35)" />
          </pattern>

          {/* Indigo shibori resist lines */}
          <pattern
            id={`indigo-${id}`}
            width="80"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 10 Q20 2, 40 10 T80 10"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <path
              d="M0 28 Q20 36, 40 28 T80 28"
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
          </pattern>

          {/* Silk sheen gradient */}
          <linearGradient id={`sheen-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.32)" />
            <stop offset="38%" stopColor="rgba(255,255,255,0.0)" />
            <stop offset="62%" stopColor="rgba(255,255,255,0.24)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.12)" />
          </linearGradient>

          {/* Soft fabric fold shadow */}
          <linearGradient id={`fold-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0,0,0,0.12)" />
            <stop offset="22%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="48%" stopColor="rgba(0,0,0,0.09)" />
            <stop offset="75%" stopColor="rgba(255,255,255,0.07)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.16)" />
          </linearGradient>
        </defs>

        {/* Base weave */}
        <rect width="400" height="400" fill={`url(#weave-${id})`} />

        {/* Texture-specific overlay */}
        {texture === "blockprint" && (
          <rect width="400" height="400" fill={`url(#block-${id})`} />
        )}
        {texture === "jacquard" && (
          <rect width="400" height="400" fill={`url(#jacquard-${id})`} />
        )}
        {texture === "wool" && (
          <rect width="400" height="400" fill={`url(#twill-${id})`} />
        )}
        {texture === "indigo" && (
          <rect width="400" height="400" fill={`url(#indigo-${id})`} />
        )}
        {texture === "silk" && (
          <rect width="400" height="400" fill={`url(#sheen-${id})`} />
        )}
        {(texture === "muslin" || texture === "khadi" || texture === "linen") && (
          <>
            <line
              x1="0"
              y1="95"
              x2="400"
              y2="98"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.5"
            />
            <line
              x1="0"
              y1="210"
              x2="400"
              y2="206"
              stroke="rgba(0,0,0,0.06)"
              strokeWidth="1.5"
            />
            <line
              x1="0"
              y1="320"
              x2="400"
              y2="323"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
          </>
        )}

        {/* Realistic drapery fold shading */}
        <rect width="400" height="400" fill={`url(#fold-${id})`} />
      </svg>

      {/* Subtle corner swatch tag on non-compact visuals */}
      {!compact && (
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-[#FAF8F5]/90 backdrop-blur-xs px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase text-[#1C1917] shadow-xs">
          <span
            className="w-2 h-2 rounded-full border border-black/15"
            style={{ backgroundColor: swatch.hex }}
          />
          {swatch.name}
        </div>
      )}
    </div>
  );
}
