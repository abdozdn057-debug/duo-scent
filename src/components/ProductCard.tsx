"use client";

import React from "react";
import { ProductImage } from "./ProductImage";
import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/db/schema";
import { useStore } from "@/context/StoreContext";
import { buildProductWhatsAppUrl, getPerfumeInsight } from "@/lib/catalog-data";
import { WhatsAppIcon } from "./icons";
import { InspiredByBadge } from "./PerfumeInsights";
import { PerfumeStage3D } from "./Scene3D";

export function ProductCard({ product }: { product: Product }) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    setQuickViewProduct,
    applyCatalogFilter,
  } = useStore();

  const liked = isWishlisted(product.slug);
  const hasDiscount =
    product.discountPercent > 0 && product.originalPriceMad > product.priceMad;
  const insight = getPerfumeInsight(product);

  return (
    <article className="group bg-white rounded-2xl border border-black/[0.07] hover:border-[#C5A059]/60 shadow-[0_8px_28px_rgba(15,15,15,0.04)] hover:shadow-[0_22px_50px_rgba(15,15,15,0.12)] transition-all duration-500 flex flex-col overflow-hidden">
      {/* Studio frame */}
      <div
        className={`relative aspect-[4/5] overflow-hidden cursor-pointer ${
          product.backdropTone === "dark" ? "bg-[#151515]" : "bg-[#F8F8F8]"
        }`}
        onClick={() => setQuickViewProduct(product)}
      >
        {/* Scene 3D خفيف: دوران بطيء + ميلان مع الماوس + إضاءة ناعمة (يتعطل فـ mobile / reduced-motion) */}
        <PerfumeStage3D
          className="absolute inset-0"
          intensity={6}
          autoAmplitude={4}
          lighting="studio"
        >
          <ProductImage
            src={product.imagePrimary}
            alt={`${product.name} – ${product.brand}`}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-0"
          />
          <ProductImage
            src={product.imageSecondary}
            alt={`${product.name} – vue détaillée`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-0 scale-100 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </PerfumeStage3D>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {hasDiscount && (
            <span className="px-2.5 py-1 rounded-full bg-[#0F0F0F] text-[#D9BD7F] border border-[#C5A059]/50 text-[11px] font-bold tracking-wider tabular-nums shadow-md">
              -{product.discountPercent}%
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-2.5 py-0.5 rounded-full bg-brushed-gold text-[#0F0F0F] text-[10px] font-bold uppercase tracking-widest shadow">
              Nouveau
            </span>
          )}
          {!hasDiscount && !product.isNewArrival && product.isBestSeller && (
            <span className="px-2.5 py-0.5 rounded-full bg-white/90 text-[#0F0F0F] border border-black/10 text-[10px] font-bold uppercase tracking-widest shadow">
              Best-seller
            </span>
          )}
        </div>

        {/* Wishlist + mobile quick view */}
        <div
          className="absolute top-3 right-3 flex flex-col gap-2 z-10"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => toggleWishlist(product.slug, product.name)}
            aria-label="Ajouter aux favoris"
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer ${
              liked
                ? "bg-[#C5A059] border-[#C5A059] text-[#0F0F0F] scale-105"
                : "bg-white/90 hover:bg-[#0F0F0F] border-black/10 text-[#0F0F0F] hover:text-[#D9BD7F]"
            }`}
          >
            <Heart
              className="w-4 h-4"
              strokeWidth={1.8}
              fill={liked ? "currentColor" : "none"}
            />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Aperçu rapide"
            className="sm:hidden w-9 h-9 rounded-full bg-white/90 border border-black/10 text-[#0F0F0F] flex items-center justify-center backdrop-blur-md cursor-pointer"
          >
            <Eye className="w-4 h-4" strokeWidth={1.8} />
          </button>
        </div>

        {/* Hover quick view */}
        <div
          className="hidden sm:flex absolute inset-x-4 bottom-4 justify-center z-10 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F0F0F]/90 hover:bg-[#0F0F0F] text-white hover:text-[#D9BD7F] border border-[#C5A059]/40 text-xs font-medium tracking-wider uppercase backdrop-blur-md shadow-lg transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#C5A059]" strokeWidth={1.8} />
            Aperçu rapide
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
            <button
              type="button"
              onClick={() =>
                applyCatalogFilter({ brand: product.brand, scrollToGrid: false })
              }
              className="uppercase tracking-[0.18em] font-semibold text-[#7A5C22] hover:text-[#0F0F0F] transition-colors cursor-pointer truncate"
            >
              {product.brand}
            </button>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="w-3.5 h-3.5 text-[#C5A059]" fill="#C5A059" strokeWidth={1.5} />
              <span className="font-semibold text-[#0F0F0F] tabular-nums">{product.rating}</span>
              <span className="text-[10px] text-black/65 tabular-nums">({product.reviewCount})</span>
            </div>
          </div>

          <h3
            onClick={() => setQuickViewProduct(product)}
            className="font-sans text-[15px] sm:text-base font-bold text-[#0F0F0F] group-hover:text-[#7A5C22] leading-snug transition-colors cursor-pointer line-clamp-2 min-h-[2.6em]"
          >
            {product.name}
          </h3>

          {/* Inspiré de + similarité */}
          {insight.inspiredBy && (
            <div className="mt-3">
              <InspiredByBadge
                inspiredBy={insight.inspiredBy}
                similarity={insight.similarity}
                variant="compact"
              />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1.5 mt-3">
            <span className="text-[10px] px-2 py-0.5 rounded bg-black/[0.05] text-black/75 font-medium">
              {product.gender}
            </span>
            {product.notesTags.map((note) => (
              <button
                key={note}
                type="button"
                onClick={() => applyCatalogFilter({ note, scrollToGrid: false })}
                className="text-[10px] px-2 py-0.5 rounded bg-[#F6F0E4] hover:bg-[#C5A059]/25 text-[#7A5C22] font-medium transition-colors cursor-pointer"
              >
                {note}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-3.5 border-t border-black/[0.07]">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <div className="flex items-baseline flex-wrap gap-x-2 tabular-nums">
              <span className="text-xl font-extrabold text-[#0F0F0F]">
                {product.priceMad} MAD
              </span>
              {hasDiscount && (
                <span className="text-xs text-[#666666] line-through">
                  {product.originalPriceMad} MAD
                </span>
              )}
            </div>
            <span className="text-[11px] font-medium text-[#7A5C22]">د.م.</span>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={() => addToCart(product, 1, true)}
              className="w-full py-2.5 px-3 rounded-xl bg-[#0F0F0F] hover:bg-[#C5A059] text-white hover:text-[#0F0F0F] text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
              Ajouter au panier
            </button>
            <a
              href={buildProductWhatsAppUrl(product.name, product.priceMad)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366] border border-[#25D366]/40 text-[#0E6B38] hover:text-white text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-all duration-300"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Commander sur WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
