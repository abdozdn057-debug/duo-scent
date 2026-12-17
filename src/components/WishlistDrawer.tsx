"use client";

import React from "react";
import { ProductImage } from "./ProductImage";
import { X, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function WishlistDrawer() {
  const {
    products,
    wishlistSlugs,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    addToCart,
  } = useStore();

  if (!isWishlistOpen) return null;

  const wishlistedProducts = products.filter((p) =>
    wishlistSlugs.includes(p.slug)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
      onClick={() => setIsWishlistOpen(false)}
    >
      <aside
        className="w-full max-w-md bg-[#F8F8F8] h-full shadow-[0_0_70px_rgba(0,0,0,0.65)] flex flex-col border-l border-[#C5A059]/35"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0F0F0F] text-[#F8F8F8] px-6 py-5 flex items-center justify-between border-b border-[#C5A059]/30">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-[#D9BD7F]" strokeWidth={1.7} />
            <h2 className="font-serif text-2xl font-semibold tracking-wide">
              Liste d’Envies
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[#C5A059] text-[#0F0F0F] text-xs font-bold tabular-nums">
              {wishlistedProducts.length}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Fermer"
            className="p-2 rounded-full text-[#E8E2D5]/75 hover:text-[#D9BD7F] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {wishlistedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#F1F1F1] border border-[#C5A059]/35 flex items-center justify-center mb-4 text-[#9F7D3A]">
                <Heart className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#0F0F0F]">
                Aucun coup de cœur enregistré
              </h3>
              <p className="text-xs text-[#6E6962] max-w-xs mt-2">
                Cliquez sur l’icône cœur sur vos flacons préférés pour les
                retrouver facilement ici.
              </p>
            </div>
          ) : (
            wishlistedProducts.map((product) => (
              <div
                key={product.slug}
                className="flex gap-3.5 p-3.5 rounded-xl bg-white border border-[#0F0F0F]/10"
              >
                <ProductImage
                  src={product.imagePrimary}
                  alt={product.name}
                  className="w-20 h-24 object-cover rounded-lg shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#9F7D3A] font-semibold">
                        {product.brand}
                      </p>
                      <h4 className="font-serif text-base font-semibold text-[#0F0F0F] line-clamp-1">
                        {product.name}
                      </h4>
                      <p className="text-sm font-bold text-[#0F0F0F] mt-0.5 tabular-nums">
                        {product.priceMad} MAD
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.slug, product.name)}
                      aria-label="Retirer"
                      className="text-[#8C867E] hover:text-red-600 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, 1, true);
                      setIsWishlistOpen(false);
                    }}
                    className="mt-2 py-2 px-3 rounded-lg bg-[#0F0F0F] hover:bg-[#C5A059] text-[#F8F8F8] hover:text-[#0F0F0F] text-[11px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Déplacer vers le panier
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
