"use client";

import React, { useState } from "react";

interface ProductImageProps {
  /** Local path, e.g. /images/liquid-brun.jpg */
  src: string;
  alt: string;
  /** Sizing / hover classes are passed through to both the image and the placeholder. */
  className?: string;
  loading?: "lazy" | "eager";
  /** Text shown on the placeholder card. Defaults to `alt`. */
  label?: string;
}

/**
- Product photo with a graceful fallback. If the file is missing or fails to load,
- a dark/gold "DUO SCENT" card fills the same box, so no broken-image icon appears.
- The failure is keyed to `src`, so a new path gets a fresh attempt automatically.
 */
export function ProductImage({
  src,
  alt,
  className = "",
  loading = "lazy",
  label,
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showPlaceholder = !src || failedSrc === src;

  if (showPlaceholder) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} flex flex-col items-center justify-center text-center bg-gradient-to-br from-[#1B1B1B] via-[#0F0F0F] to-[#21190C] ring-1 ring-inset ring-[#C5A059]/30`}
      >
        <span className="font-serif font-semibold tracking-[0.22em] text-[#D9BD7F] text-[clamp(10px,2.4vw,18px)] leading-none">
          DUO SCENT
        </span>
        <span className="block w-10 h-px bg-gradient-to-r from-transparent via-[#C5A059] to-transparent my-2.5" />
        <span className="px-3 text-[clamp(7px,1.6vw,10px)] uppercase tracking-[0.2em] text-white/55 line-clamp-2 leading-relaxed">
          {label ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
}
