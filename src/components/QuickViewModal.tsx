"use client";

import React, { useState, useEffect } from "react";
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
  MessageSquarePlus,
  Send,
  Loader2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildProductWhatsAppUrl, getPerfumeInsight } from "@/lib/catalog-data";
import { WhatsAppIcon } from "./icons";
import { InspiredByBadge, NotesPyramid } from "./PerfumeInsights";
import type { Product } from "@/db/schema";

const DECANT_OPTIONS = [
  { key: "10ml", label: "10 ml", volumeMl: 10, price: 50 },
  { key: "20ml", label: "20 ml", volumeMl: 20, price: 90 },
  { key: "30ml", label: "30 ml", volumeMl: 30, price: 130 },
] as const;

// صورة واحدة للـ Décant كتطبق على 10ml و 20ml و 30ml كاملين (ومن غير 100ml كتبقى الكبيرة)
const DECANT_IMAGES: Record<string, string> = {
  // --- MEN & UNISEX COLLECTION ---
  "9pm-night-out-rebel": "/images/products/9pm-rebel-10ml.jpg",
  "liquid-brun": "/images/products/liquid-brun-10ml.jpg",
  "voux-turquoise": "/images/products/voux-turquoise-10ml.jpg",
  "your-touch-intense": "/images/products/your-touch-intense-10ml.jpg",
  "mawj-moscow-mule": "/images/products/mawj-moscow-mule-10ml.jpg",
  "qaed-al-fursan-unlimited": "/images/products/qaed-al-fursan-unlimited-10ml.jpg",
  "jean-lowe-verde-aura": "/images/products/jean-lowe-verde-aura-10ml.jpg",
  "rayhaan-ocean-rush": "/images/products/rayhaan-ocean-rush-10ml.jpg",
  "rayhaan-lion": "/images/products/rayhaan-lion-10ml.jpg",
  "rayhaan-imperia-intense": "/images/products/rayhaan-imperia-intense-10ml.jpg",
  "rayhaan-corium": "/images/products/rayhaan-corium-10ml.jpg",
  "pacific-rayhaan-parfum-homme-100ml": "/images/products/pacific-rayhaan-10ml.jpg",
  "proud-of-you-amber": "/images/products/proud-of-you-amber-10ml.jpg",
  "venti": "/images/products/venti-10ml.jpg",
  "bois-de-bois": "/images/products/bois-de-bois-10ml.jpg",
  "fantasme-jean-lowe": "/images/products/fantasme-jean-lowe-10ml.jpg",
  "summer-vibes-jean-lowe": "/images/products/summer-vibes-jean-lowe-10ml.jpg",
  "aether": "/images/products/aether-10ml.jpg",
  "ebene": "/images/products/ebene-10ml.jpg",
  "optimystic": "/images/products/optimystic-10ml.jpg",
  "the-kingdom-pour-homme": "/images/products/the-kingdom-pour-homme-10ml.jpg",
  "the-kingdom": "/images/products/the-kingdom-10ml.jpg",
  "qaed-al-fursan": "/images/products/qaed-al-fursan-10ml.jpg",
  "now-rave": "/images/products/now-rave-10ml.jpg",
  "his-confession": "/images/products/his-confession-10ml.jpg",
  "proud-of-you-intense": "/images/products/proud-of-you-intense-10ml.jpg",
  "musamam-white-intense": "/images/products/musamam-white-intense-10ml.jpg",
  "musamam": "/images/products/musamam-10ml.jpg",
  "musamam-black-intense": "/images/products/musamam-black-intense-10ml.jpg",
  "urban-man-elixir": "/images/products/urban-man-elixir-10ml.jpg",

  // --- WOMEN COLLECTION ---
  "atheeri": "/images/products/atheeri-10ml.jpg",
  "nora": "/images/products/nora-10ml.jpg",
  "lattafa-haya": "/images/products/lattafa-haya-10ml.jpg",
  "eclaire-banoffi": "/images/products/eclaire-banoffi-10ml.jpg",
  "yara-elixir": "/images/products/yara-elixir-10ml.jpg",
  "ana-abiyedh-coral": "/images/products/ana-abiyedh-coral-10ml.jpg",
  "rayhaan-floriana": "/images/products/rayhaan-floriana-10ml.jpg",
  "rayhaan-ayka": "/images/products/rayhaan-ayka-10ml.jpg",
  "rayhaan-pretty-in-pink": "/images/products/rayhaan-pretty-in-pink-10ml.jpg",
  "jouri": "/images/products/jouri-10ml.jpg",
  "inizio-for-her-edp-100ml": "/images/products/inizio-for-her-10ml.jpg",
  "yes-i-am-the-queen-lady": "/images/products/yes-i-am-the-queen-lady-10ml.jpg",
  "prohibit-rouge": "/images/products/prohibit-rouge-10ml.jpg",
  "eclat-de-lune": "/images/products/eclat-de-lune-10ml.jpg",
  "ideal-l-intense": "/images/products/ideal-l-intense-10ml.jpg",
  "noor": "/images/products/noor-10ml.jpg",
  "eclaire-pistache": "/images/products/eclaire-pistache-10ml.jpg",
  "her-confession": "/images/products/her-confession-10ml.jpg",
  "irida-extrait": "/images/products/irida-extrait-10ml.jpg",
};

type ClientReview = {
  id: number;
  productSlug: string;
  author: string;
  city?: string | null;
  rating: number;
  comment: string;
  createdAt: string;
};

type DecantKey = (typeof DECANT_OPTIONS)[number]["key"] | null;

function getSeasonLabel(notesTags: string[]): string {
  const tags = notesTags.map((t) => t.toLowerCase());
  const isSummer = tags.some((t) => t.includes("frais") || t.includes("agrume"));
  const isWinter = tags.some(
    (t) =>
      t.includes("vanille") ||
      t.includes("oud") ||
      t.includes("gourmand") ||
      t.includes("ambre")
  );
  if (isSummer && isWinter) return "ÉTÉ / HIVER";
  if (isSummer) return "ÉTÉ";
  if (isWinter) return "HIVER";
  return "ÉTÉ / HIVER";
}

function formatReviewDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString("fr-FR", {
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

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
  // null = Full 100ml bottle selected by default
  const [selectedDecant, setSelectedDecant] = useState<DecantKey>(null);

  // Database Reviews state
  const [reviewsList, setReviewsList] = useState<ClientReview[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewCity, setReviewCity] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewStatus, setReviewStatus] = useState<{
    ok: boolean;
    msg: string;
  } | null>(null);

  const [lastSlug, setLastSlug] = useState<string | null>(null);
  const currentSlug = quickViewProduct?.slug ?? null;
  if (currentSlug !== lastSlug) {
    setLastSlug(currentSlug);
    setActiveImageIdx(0);
    setQty(1);
    setSelectedDecant(null);
    setShowReviewForm(false);
    setReviewAuthor("");
    setReviewCity("");
    setReviewRating(5);
    setReviewComment("");
    setReviewStatus(null);
    setReviewsList([]);
  }

  useEffect(() => {
    if (!currentSlug) return;
    let cancelled = false;
    setReviewsLoading(true);
    fetch(`/api/reviews?slug=${encodeURIComponent(currentSlug)}`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && Array.isArray(data.reviews)) {
          setReviewsList(data.reviews);
        }
      })
      .catch(() => {
        if (!cancelled) setReviewsList([]);
      })
      .finally(() => {
        if (!cancelled) setReviewsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [currentSlug]);

  if (!quickViewProduct) return null;

  const p = quickViewProduct;
  const liked = isWishlisted(p.slug);
  const insight = getPerfumeInsight(p);
  const seasonLabel = getSeasonLabel(p.notesTags);
  const genderLabel = p.gender === "Unisex" ? "MIXTE" : p.gender.toUpperCase();
  const mainFamily = p.notesTags[0]?.toUpperCase() ?? "PARFUM";

  const activeDecant = DECANT_OPTIONS.find((opt) => opt.key === selectedDecant);
  const isDecant = Boolean(activeDecant);

  // كتطبق صورة الـ Décant على 10ml و 20ml و 30ml كاملين، و100ml كتبقى بالصورة الكبيرة
  const decantImage = isDecant ? DECANT_IMAGES[p.slug] : undefined;
  const displayedImage =
    decantImage ?? (activeImageIdx === 0 ? p.imagePrimary : p.imageSecondary);

  const displayPrice = activeDecant ? activeDecant.price : p.priceMad;
  const displayOriginalPrice = isDecant ? displayPrice : p.originalPriceMad;
  const savingsMad = displayOriginalPrice - displayPrice;
  const hasDiscount =
    !isDecant && p.discountPercent > 0 && p.originalPriceMad > p.priceMad;

  const cartProduct: Product = activeDecant
    ? {
        ...p,
        slug: `${p.slug}-decant-${activeDecant.key}`,
        name: `${p.name} — Décant ${activeDecant.label}`,
        priceMad: activeDecant.price,
        originalPriceMad: activeDecant.price,
        discountPercent: 0,
        volumeMl: activeDecant.volumeMl,
      }
    : p;

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    setReviewSubmitting(true);
    setReviewStatus(null);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productSlug: p.slug,
          author: reviewAuthor.trim(),
          city: reviewCity.trim() || null,
          rating: reviewRating,
          comment: reviewComment.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setReviewStatus({
          ok: false,
          msg: data.error || "Impossible d'envoyer votre avis.",
        });
      } else {
        setReviewsList((prev) => [data.review, ...prev]);
        setReviewAuthor("");
        setReviewCity("");
        setReviewRating(5);
        setReviewComment("");
        setShowReviewForm(false);
        setReviewStatus({
          ok: true,
          msg: "Merci ! Votre avis a été publié avec succès.",
        });
      }
    } catch {
      setReviewStatus({
        ok: false,
        msg: "Erreur réseau. Veuillez réessayer.",
      });
    } finally {
      setReviewSubmitting(false);
    }
  };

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
                src={displayedImage}
                alt={activeDecant ? `${p.name} ${activeDecant.label}` : p.name}
                className="w-full h-full object-cover transition-all duration-500"
              />
              {hasDiscount && (
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0F0F0F] text-[#D9BD7F] border border-[#C5A059]/50 text-xs font-bold tabular-nums">
                  -{p.discountPercent}% • Économisez {savingsMad} MAD
                </span>
              )}
              {activeDecant && (
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-brushed-gold text-[#0F0F0F] text-xs font-bold uppercase tracking-wider shadow-md">
                  Décant {activeDecant.label}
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
              <div className="flex items-center justify-between gap-2 pr-12">
                <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#7A5C22]">
                  {p.brand}
                </span>
                <div className="inline-flex items-center gap-1 text-xs">
                  <Star
                    className="w-4 h-4 text-[#C5A059]"
                    fill="#C5A059"
                    strokeWidth={1.5}
                  />
                  <strong className="text-[#0F0F0F]">{p.rating}</strong>
                  <span className="text-[#55524D]">
                    ({p.reviewCount + reviewsList.length} avis)
                  </span>
                </div>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F0F0F] leading-tight">
                {p.name}
              </h2>

              <div className="flex items-baseline gap-3 tabular-nums">
                <span className="text-3xl font-bold text-[#0F0F0F]">
                  {displayPrice} MAD
                </span>
                <span className="text-sm font-semibold text-[#7A5C22]">
                  (د.م.)
                </span>
                {hasDiscount && (
                  <span className="text-base text-[#666666] line-through">
                    {p.originalPriceMad} MAD
                  </span>
                )}
              </div>

              {/* Gender / Season / Family Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="px-3 py-1.5 border border-[#0F0F0F]/40 bg-white text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F0F0F]">
                  {genderLabel}
                </span>
                <span className="px-3 py-1.5 border border-[#C5A059] bg-[#FAF8F5] text-[10px] font-bold uppercase tracking-[0.14em] text-[#7A5C22]">
                  {seasonLabel}
                </span>
                <span className="px-3 py-1.5 border border-[#0F0F0F]/40 bg-white text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F0F0F]">
                  {mainFamily}
                </span>
              </div>

              {/* Décants Only (10ml / 20ml / 30ml) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7A5C22]">
                    Ou essayer en Décant :
                  </p>
                  {isDecant && (
                    <button
                      type="button"
                      onClick={() => setSelectedDecant(null)}
                      className="text-[10px] underline text-[#7A5C22] hover:text-[#0F0F0F] cursor-pointer"
                    >
                      Revenir au flacon {p.volumeMl}ml
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {DECANT_OPTIONS.map((opt) => {
                    const active = selectedDecant === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() =>
                          setSelectedDecant(active ? null : opt.key)
                        }
                        className={`py-2.5 px-2 rounded-xl border text-center transition-all cursor-pointer ${
                          active
                            ? "bg-[#0F0F0F] border-[#C5A059] text-[#F8F8F8] shadow-sm"
                            : "bg-white border-[#0F0F0F]/15 text-[#0F0F0F] hover:border-[#C5A059]"
                        }`}
                      >
                        <div className="text-xs font-bold leading-tight">
                          {opt.label}
                        </div>
                        <div
                          className={`text-[11px] mt-0.5 tabular-nums font-semibold ${
                            active ? "text-[#D9BD7F]" : "text-[#7A5C22]"
                          }`}
                        >
                          {opt.price} MAD
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A4742]">
                <span className="px-2.5 py-1 rounded-md bg-[#ECECEC] font-medium">
                  {p.concentration}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#ECECEC] font-medium">
                  {activeDecant
                    ? `Décant ${activeDecant.label}`
                    : `Flacon ${p.volumeMl} ml`}
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  En stock ({p.stock} disponibles)
                </span>
              </div>

              {/* Inspiré de + similarité */}
              <InspiredByBadge
                inspiredBy={insight.inspiredBy}
                similarity={insight.similarity}
                variant="full"
              />

              <p className="text-sm text-[#4A4742] leading-relaxed">
                {p.description}
              </p>

              {/* Olfactory Pyramid with Real Photos */}
              <NotesPyramid notes={insight.notes} />
            </div>

            {/* Purchase Controls */}
            <div className="mt-6 pt-5 border-t border-[#0F0F0F]/10 space-y-3">
              <div className="flex items-center gap-3">
                {/* Quantity Stepper */}
                <div className="inline-flex items-center rounded-xl border border-[#0F0F0F]/20 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    className="p-3 text-[#0F0F0F] hover:text-[#7A5C22] cursor-pointer"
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
                    className="p-3 text-[#0F0F0F] hover:text-[#7A5C22] cursor-pointer"
                    aria-label="Augmenter la quantité"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={() => {
                    addToCart(cartProduct, qty, true);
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
                onClick={() => expressBuyNow(cartProduct, qty)}
                className="w-full py-3.5 px-5 rounded-xl bg-brushed-gold text-[#0F0F0F] text-xs font-bold uppercase tracking-[0.15em] flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Zap className="w-4 h-4" strokeWidth={2} />
                Commander Maintenant – Paiement à la livraison
              </button>

              {/* WhatsApp Direct Order */}
              <a
                href={buildProductWhatsAppUrl(
                  cartProduct.name,
                  cartProduct.priceMad,
                  qty
                )}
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

        {/* Avis Clients Section (Database Direct Publish) */}
        <div className="border-t border-[#0F0F0F]/10 bg-white px-6 sm:px-8 py-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F0F0F]">
                Avis clients ({reviewsList.length})
              </h3>
              <p className="text-xs text-[#55524D] mt-0.5">
                Partagez votre expérience avec {p.name} — votre avis apparaît directement sur le site.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowReviewForm((prev) => !prev);
                setReviewStatus(null);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F0F0F] hover:bg-[#C5A059] text-[#D9BD7F] hover:text-[#0F0F0F] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              {showReviewForm ? "Fermer" : "Laisser un avis"}
            </button>
          </div>

          {reviewStatus && (
            <div
              className={`mb-4 p-3 rounded-xl text-xs font-medium border ${
                reviewStatus.ok
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              {reviewStatus.msg}
            </div>
          )}

          {showReviewForm && (
            <form
              onSubmit={handleSubmitReview}
              className="mb-5 p-4 rounded-xl bg-[#F8F8F8] border border-[#C5A059]/40 space-y-3"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2B2926]">
                  Votre note :
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      aria-label={`${star} étoiles`}
                      className="p-0.5 cursor-pointer"
                    >
                      <Star
                        className="w-5 h-5 transition-colors"
                        fill={star <= reviewRating ? "#C5A059" : "none"}
                        stroke={star <= reviewRating ? "#C5A059" : "#999999"}
                        strokeWidth={1.8}
                      />
                    </button>
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#7A5C22] ml-1">
                  {reviewRating}/5
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="review-author"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#2B2926] mb-1"
                  >
                    Votre nom *
                  </label>
                  <input
                    id="review-author"
                    type="text"
                    required
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Ex : Youssef / Salma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0F0F0F]/15 focus:border-[#C5A059] outline-none text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="review-city"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#2B2926] mb-1"
                  >
                    Ville (optionnel)
                  </label>
                  <input
                    id="review-city"
                    type="text"
                    value={reviewCity}
                    onChange={(e) => setReviewCity(e.target.value)}
                    placeholder="Ex : Casablanca"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0F0F0F]/15 focus:border-[#C5A059] outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-comment"
                  className="block text-[11px] font-bold uppercase tracking-wider text-[#2B2926] mb-1"
                >
                  Votre commentaire *
                </label>
                <textarea
                  id="review-comment"
                  required
                  rows={2}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Qu'avez-vous pensé de la tenue et de l'odeur ?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0F0F0F]/15 focus:border-[#C5A059] outline-none text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={reviewSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F0F0F] hover:bg-[#C5A059] text-[#D9BD7F] hover:text-[#0F0F0F] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60"
              >
                {reviewSubmitting ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                {reviewSubmitting ? "Publication..." : "Publier mon avis"}
              </button>
            </form>
          )}

          {reviewsLoading ? (
            <div className="flex items-center gap-2 text-xs text-[#55524D] py-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#C5A059]" />
              Chargement des avis...
            </div>
          ) : reviewsList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {reviewsList.map((rev) => (
                <div
                  key={rev.id}
                  className="p-4 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/25"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <strong className="text-xs font-bold text-[#0F0F0F]">
                      {rev.author}
                      {rev.city ? ` • ${rev.city}` : ""}
                    </strong>
                    <span className="text-[10px] text-[#55524D]">
                      {formatReviewDate(rev.createdAt)}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 mb-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5"
                        fill={s <= rev.rating ? "#C5A059" : "none"}
                        stroke={s <= rev.rating ? "#C5A059" : "#999999"}
                        strokeWidth={1.6}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#2B2926] leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#55524D] italic">
              Soyez le premier à partager votre avis sur {p.name} !
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
