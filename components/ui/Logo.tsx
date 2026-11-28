/**
 * Logo — Inan Labs
 *
 * Uses the uploaded Inan Labs transparent PNG brand assets from `public/`:
 * - `inan_labs_transparent.png` (full horizontal logo)
 * - `inan_labs_symbol_transparent.png` (symbol mark)
 *
 * Automatically adapts dark-ink pixels to crisp off-white on dark backgrounds
 * while keeping the red accent vibrant red.
 */

"use client";

import React, { useId } from "react";
import fullLogoAsset from "@/public/inan_labs_transparent.png";
import symbolLogoAsset from "@/public/inan_labs_symbol_transparent.png";

interface LogoProps {
  /** Pixel height of the mark (width scales proportionally) */
  size?: number;
  /** "navy" = original dark on light, "cream" = light-adapted on dark */
  variant?: "navy" | "cream";
  /** Show only the symbol mark, not the full wordmark */
  markOnly?: boolean;
  className?: string;
}

export default function Logo({
  size = 48,
  variant = "navy",
  markOnly = false,
  className = "",
}: LogoProps) {
  const uid = useId().replace(/:/g, "");
  const filterId = `inan-logo-adapt-${uid}`;
  const isDarkSurface = variant === "cream";

  const asset = markOnly ? symbolLogoAsset : fullLogoAsset;
  const viewBoxW = asset.width || (markOnly ? 656 : 2048);
  const viewBoxH = asset.height || (markOnly ? 365 : 682);
  const computedWidth = Math.round((size * viewBoxW) / viewBoxH);

  return (
    <svg
      viewBox={`0 0 ${viewBoxW} ${viewBoxH}`}
      height={size}
      width={computedWidth}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Inan Labs"
      role="img"
      style={{ display: "block", overflow: "visible" }}
    >
      {isDarkSurface && (
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="
                0     0   0   0.95  0
               -1.60  1   0   0.95  0
               -1.60  0   1   0.95  0
                0     0   0   1     0
              "
            />
          </filter>
        </defs>
      )}
      <image
        href={asset.src}
        x="0"
        y="0"
        width={viewBoxW}
        height={viewBoxH}
        preserveAspectRatio="xMidYMid meet"
        filter={isDarkSurface ? `url(#${filterId})` : undefined}
      />
    </svg>
  );
}
