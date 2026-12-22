"use client";

import React from "react";
import { ProductImage } from "./ProductImage";
import {
  X,
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  Truck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  FREE_SHIPPING_THRESHOLD_MAD,
  buildCartWhatsAppUrl,
} from "@/lib/catalog-data";
import { WhatsAppIcon } from "./icons";

function getCartItemImage(product: {
  slug: string;
  volumeMl: number;
  name: string;
  imagePrimary: string;
}) {
  const isDecant =
    product.volumeMl === 10 || /décant|decant|10\s*ml/i.test(product.name);
  if (!isDecant) return product.imagePrimary;

  const baseSlug = product.slug
    .toLowerCase()
    .split(/::|__|\/|#/)[0]
    .replace(/(-|_)*(decant|10-?ml|10).*$/i, "")
    .replace(/-+$/, "");

  return `/images/decants/${baseSlug}.jpg`;
}

export function CartDrawer() {
  const {
    products,
    cart,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    subtotalMad,
    shippingMad,
    totalMad,
    freeShippingProgress,
    remainingForFreeShippingMad,
    totalItemsCount,
  } = useStore();

  if (!isCartOpen) return null;

  // Suggest a complementary fragrance not yet in cart to unlock free shipping
  const upsellCandidate =
    remainingForFreeShippingMad > 0
      ? products.find(
          (p) => !cart.some((item) => item.product.slug === p.slug)
        )
      : null;

  const whatsappCartUrl = buildCartWhatsAppUrl(
    cart.map(({ product, quantity }) => ({
      name: product.name,
      brand: product.brand,
      priceMad: product.priceMad,
      quantity,
    })),
    subtotalMad,
    shippingMad,
    totalMad
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        className="w-full max-w-md bg-[#F8F8F8] h-full shadow-[0_0_70px_rgba(0,0,0,0.65)] flex flex-col border-l border-[#C5A059]/35"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="bg-[#0F0F0F] text-[#F8F8F8] px-6 py-5 flex items-center justify-between border-b border-[#C5A059]/30">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D9BD7F]" strokeWidth={1.7} />
            <h2 className="font-serif text-2xl font-semibold tracking-wide">
              Votre Panier
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[#C5A059] text-[#0F0F0F] text-xs font-bold tabular-nums">
              {totalItemsCount}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Fermer le panier"
            className="p-2 rounded-full text-[#E8E2D5]/75 hover:text-[#D9BD7F] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-6 py-4 bg-[#F1F1F1] border-b border-[#C5A059]/25">
          {remainingForFreeShippingMad > 0 ? (
            <div className="flex items-center gap-2 text-xs text-[#2B2926] mb-2">
              <Truck className="w-4 h-4 text-[#9F7D3A] shrink-0" />
              <span>
                Plus que{" "}
                <strong className="text-[#0F0F0F] font-bold tabular-nums">
                  {remainingForFreeShippingMad} MAD (د.م.)
                </strong>{" "}
                pour débloquer la{" "}
                <strong className="text-[#9F7D3A]">Livraison Gratuite</strong>{" "}
                au Maroc !
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-emerald-800 font-semibold mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>
                Félicitations ! Vous bénéficiez de la{" "}
                <strong>Livraison Gratuite</strong> partout au Maroc.
              </span>
            </div>
          )}
          <div className="w-full h-2 rounded-full bg-[#DED8CE] overflow-hidden">
            <div
              className="h-full rounded-full bg-brushed-gold transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-[#7A746B] mt-1 tabular-nums">
            <span>0 MAD</span>
            <span>Seuil gratuit : {FREE_SHIPPING_THRESHOLD_MAD} MAD</span>
          </div>
        </div>

        {/* Cart Items Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#F1F1F1] border border-[#C5A059]/35 flex items-center justify-center mb-4 text-[#9F7D3A]">
                <ShoppingBag className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#0F0F0F]">
                Votre panier est vide
              </h3>
              <p className="text-xs text-[#6E6962] max-w-xs mt-2 mb-6 leading-relaxed">
                Explorez nos créations Lattafa, French Avenue, Maison Alhambra
                et Rayhaan avec paiement à la livraison partout au Maroc.
              </p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-3 rounded-full bg-[#0F0F0F] text-[#D9BD7F] text-xs font-bold uppercase tracking-widest hover:bg-[#C5A059] hover:text-[#0F0F0F] transition-colors cursor-pointer"
              >
                Découvrir nos parfums
              </button>
            </div>
          ) : (
            <>
              {cart.map(({ product, quantity }) => {
                const isDecant =
                  product.volumeMl === 10 ||
                  /décant|decant|10\s*ml/i.test(product.name);
                const itemImage = getCartItemImage(product);

                return (
                  <div
                    key={product.slug}
                    className="flex gap-3.5 p-3.5 rounded-xl bg-white border border-[#0F0F0F]/10 shadow-xs"
                  >
                    {isDecant ? (
                      <img
                        src={itemImage}
                        alt={product.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = product.imagePrimary;
                        }}
                        className="w-20 h-24 object-contain rounded-lg bg-white shrink-0"
                      />
                    ) : (
                      <ProductImage
                        src={product.imagePrimary}
                        alt={product.name}
                        className="w-20 h-24 object-cover rounded-lg bg-[#F1F1F1] shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-[#9F7D3A] font-semibold">
                              {product.brand}
                            </p>
                            <h4 className="font-serif text-base font-semibold text-[#0F0F0F] leading-snug line-clamp-1">
                              {product.name}
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.slug)}
                            aria-label="Supprimer"
                            className="text-[#8C867E] hover:text-red-600 transition-colors p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#6E6962]">
                          {product.volumeMl} ml • {product.concentration}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2.5">
                        <div className="inline-flex items-center rounded-lg border border-[#0F0F0F]/15 bg-[#F8F8F8]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.slug, quantity - 1)
                            }
                            aria-label="Moins"
                            className="px-2.5 py-1 text-[#0F0F0F] hover:text-[#9F7D3A] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.slug, quantity + 1)
                            }
                            aria-label="Plus"
                            className="px-2.5 py-1 text-[#0F0F0F] hover:text-[#9F7D3A] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right tabular-nums">
                          <span className="text-sm font-bold text-[#0F0F0F]">
                            {product.priceMad * quantity} MAD
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Smart Free-Shipping Upsell Card */}
              {upsellCandidate && (
                <div className="p-3.5 rounded-xl bg-[#0F0F0F] text-[#F8F8F8] border border-[#C5A059]/40 mt-4">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#D9BD7F] font-semibold mb-2">
                    <Sparkles className="w-3 h-3" />
                    Complétez pour la Livraison Gratuite
                  </div>
                  <div className="flex items-center gap-3">
                    <ProductImage
                      src={upsellCandidate.imagePrimary}
                      alt={upsellCandidate.name}
                      className="w-12 h-14 object-cover rounded-md shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-sm font-semibold truncate">
                        {upsellCandidate.name}
                      </p>
                      <p className="text-xs text-[#D9BD7F] font-bold tabular-nums">
                        {upsellCandidate.priceMad} MAD
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(upsellCandidate, 1, true)}
                      className="px-3 py-2 rounded-lg bg-brushed-gold text-[#0F0F0F] text-[11px] font-bold uppercase tracking-wider shrink-0 cursor-pointer"
                    >
                      + Ajouter
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Cart Footer Summary & COD Checkout Button */}
        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-[#0F0F0F]/10 space-y-3.5">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#55524D]">
                <span>Sous-total</span>
                <span className="font-semibold text-[#0F0F0F] tabular-nums">
                  {subtotalMad} MAD
                </span>
              </div>
              <div className="flex justify-between text-[#55524D]">
                <span>Livraison (Partout au Maroc)</span>
                {shippingMad === 0 ? (
                  <span className="font-bold text-emerald-700 uppercase">
                    Gratuite
                  </span>
                ) : (
                  <span className="font-semibold text-[#0F0F0F] tabular-nums">
                    {shippingMad} MAD
                  </span>
                )}
              </div>
              <div className="flex justify-between items-baseline pt-2.5 border-t border-[#0F0F0F]/10">
                <span className="text-sm font-bold text-[#0F0F0F]">
                  Total à payer à la livraison
                </span>
                <span className="text-xl font-bold text-[#0F0F0F] tabular-nums">
                  {totalMad} MAD{" "}
                  <span className="text-xs font-medium text-[#7A5E26]">
                    (د.م.)
                  </span>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full py-4 px-5 rounded-xl bg-brushed-gold text-[#0F0F0F] text-xs sm:text-sm font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(197,160,89,0.35)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              <span>Commander – Paiement à la livraison</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </button>

            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#8C8C8C]">
              <span className="h-px flex-1 bg-black/10" />
              ou
              <span className="h-px flex-1 bg-black/10" />
            </div>

            <a
              href={whatsappCartUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1FB959] text-white text-xs sm:text-sm font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(37,211,102,0.3)] transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Finaliser sur WhatsApp
            </a>
            <p className="text-[10px] text-center text-[#8C8C8C]">
              Le récapitulatif complet de votre panier ({totalMad} MAD) sera envoyé au 06 60 51 57 24.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
