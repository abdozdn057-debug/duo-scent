"use client";

import React, { useState } from "react";
import { ProductImage } from "./ProductImage";
import {
  X,
  ShoppingBag,
  Zap,
  Heart,
  Star,
  CheckCircle2,
  Minus,
  Plus,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildProductWhatsAppUrl } from "@/lib/catalog-data";
import { WhatsAppIcon } from "./icons";

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    expressBuyNow,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState<0 | 1>(0);
  const [qty, setQty] = useState(1);

  const [lastSlug, setLastSlug] = useState<string | null>(null);
  const currentSlug = quickViewProduct?.slug ?? null;
  if (currentSlug !== lastSlug) {
    setLastSlug(currentSlug);
    setActiveImageIdx(0);
    setQty(1);
  }

  if (!quickViewProduct) return null;

  const p = quickViewProduct;
  const liked = isWishlisted(p.slug);
  const savingsMad = p.originalPriceMad - p.priceMad;

  const hasDiscount = p.discountPercent > 0 && p.originalPriceMad > p.priceMad;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto"
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F8F8F8] rounded-2xl border border-[#C5A059]/40 shadow-[0_30px_90px_rgba(0,0,0,0.65)] overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Fermer"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0F0F0F]/85 hover:bg-[#C5A059] text-[#F8F8F8] hover:text-[#0F0F0F] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.8} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Studio Gallery */}
          <div className="md:col-span-6 bg-[#111115] p-5 sm:p-7 flex flex-col justify-between">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#18181D]">
              <ProductImage
                src={activeImageIdx === 0 ? p.imagePrimary : p.imageSecondary}
                alt={p.name}
                className="w-full h-full object-cover transition-all duration-500"
              />
              {hasDiscount && (
              <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0F0F0F] text-[#D9BD7F] border border-[#C5A059]/50 text-xs font-bold tabular-nums">
                -{p.discountPercent}% • Économisez {savingsMad} MAD
              </span>
              )}
            </div>

            {/* Dual Angle Thumbnails */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button
                type="button"
                onClick={() => setActiveImageIdx(0)}
                className={`flex items-center gap-2.5 p-2 rounded-lg border text-left transition-all cursor-pointer ${
                  activeImageIdx === 0
                    ? "border-[#C5A059] bg-white/10"
                    : "border-white/10 bg-white/[0.03] opacity-70 hover:opacity-100"
                }`}
              >
                <ProductImage
                  src={p.imagePrimary}
                  alt="Vue studio"
                  className="w-11 h-12 object-cover rounded"
                />
                <span className="text-[11px] text-[#F8F8F8] font-medium">
                  Flacon Studio
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveImageIdx(1)}
                className={`flex items-center gap-2.5 p-2 rounded-lg border text-left transition-all cursor-pointer ${
                  activeImageIdx === 1
                    ? "border-[#C5A059] bg-white/10"
                    : "border-white/10 bg-white/[0.03] opacity-70 hover:opacity-100"
                }`}
              >
                <ProductImage
                  src={p.imageSecondary}
                  alt="Vue ambiance"
                  className="w-11 h-12 object-cover rounded"
                />
                <span className="text-[11px] text-[#F8F8F8] font-medium">
                  Angle Détail
                </span>
              </button>
            </div>
          </div>

          {/* Right Fragrance Details & Olfactory Pyramid */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#9F7D3A]">
                  {p.brand} • {p.gender}
                </span>
                <div className="inline-flex items-center gap-1 text-xs">
                  <Star
                    className="w-4 h-4 text-[#C5A059]"
                    fill="#C5A059"
                    strokeWidth={1.5}
                  />
                  <strong className="text-[#0F0F0F]">{p.rating}</strong>
                  <span className="text-[#6E6962]">({p.reviewCount} avis)</span>
                </div>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F0F0F] leading-tight">
                {p.name}
              </h2>

              <div className="flex items-baseline gap-3 tabular-nums">
                <span className="text-3xl font-bold text-[#0F0F0F]">
                  {p.priceMad} MAD
                </span>
                <span className="text-sm font-semibold text-[#7A5E26]">
                  (د.م.)
                </span>
                {hasDiscount && (
                  <span className="text-base text-[#8C867E] line-through">
                  {p.originalPriceMad} MAD
                </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A4742]">
                <span className="px-2.5 py-1 rounded-md bg-[#ECECEC] font-medium">
                  {p.concentration}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#ECECEC] font-medium">
                  Flacon {p.volumeMl} ml
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  En stock ({p.stock} disponibles)
                </span>
              </div>

              <p className="text-sm text-[#4A4742] leading-relaxed">
                {p.description}
              </p>

              {/* Olfactory Pyramid */}
              <div className="p-4 rounded-xl bg-[#F1F1F1] border border-[#C5A059]/25 space-y-2.5 text-xs">
                <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#7A5E26]">
                  Pyramide Olfactive
                </p>
                <div>
                  <span className="font-semibold text-[#0F0F0F]">
                    Notes de Tête :{" "}
                  </span>
                  <span className="text-[#4A4742]">{p.topNotes}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#0F0F0F]">
                    Notes de Cœur :{" "}
                  </span>
                  <span className="text-[#4A4742]">{p.heartNotes}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#0F0F0F]">
                    Notes de Fond :{" "}
                  </span>
                  <span className="text-[#4A4742]">{p.baseNotes}</span>
                </div>
              </div>
            </div>

            {/* Purchase Controls */}
            <div className="mt-6 pt-5 border-t border-[#0F0F0F]/10 space-y-3">
              <div className="flex items-center gap-3">
                {/* Quantity Stepper */}
                <div className="inline-flex items-center rounded-xl border border-[#0F0F0F]/20 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    className="p-3 text-[#0F0F0F] hover:text-[#9F7D3A] cursor-pointer"
                    aria-label="Diminuer la quantité"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-bold tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((prev) => Math.min(10, prev + 1))}
                    className="p-3 text-[#0F0F0F] hover:text-[#9F7D3A] cursor-pointer"
                    aria-label="Augmenter la quantité"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={() => {
                    addToCart(p, qty, true);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 py-3.5 px-5 rounded-xl bg-[#0F0F0F] hover:bg-[#232329] text-[#F8F8F8] text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D9BD7F]" />
                  Ajouter au panier
                </button>

                {/* Wishlist */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(p.slug, p.name)}
                  aria-label="Favori"
                  className={`p-3.5 rounded-xl border transition-colors cursor-pointer ${
                    liked
                      ? "bg-[#C5A059] border-[#C5A059] text-[#0F0F0F]"
                      : "bg-white border-[#0F0F0F]/20 text-[#0F0F0F] hover:border-[#C5A059]"
                  }`}
                >
                  <Heart
                    className="w-4 h-4"
                    fill={liked ? "currentColor" : "none"}
                  />
                </button>
              </div>

              {/* Express 1-Click COD Checkout Button */}
              <button
                type="button"
                onClick={() => expressBuyNow(p, qty)}
                className="w-full py-3.5 px-5 rounded-xl bg-brushed-gold text-[#0F0F0F] text-xs font-bold uppercase tracking-[0.15em] flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Zap className="w-4 h-4" strokeWidth={2} />
                Commander Maintenant – Paiement à la livraison
              </button>

              {/* WhatsApp Direct Order */}
              <a
                href={buildProductWhatsAppUrl(p.name, p.priceMad, qty)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1FB959] text-white text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Commander sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
