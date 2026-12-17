"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ProductImage } from "./ProductImage";
import {
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { HERO_SLIDES, buildProductWhatsAppUrl } from "@/lib/catalog-data";
import { useStore } from "@/context/StoreContext";
import type { Product } from "@/db/schema";
import { WhatsAppIcon } from "./icons";

export function HeroCarousel() {
  const { products, addToCart, setQuickViewProduct, applyCatalogFilter } =
    useStore();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = useCallback(
    () => setCurrent((p) => (p + 1) % HERO_SLIDES.length),
    []
  );
  const prevSlide = useCallback(
    () => setCurrent((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length),
    []
  );

  useEffect(() => {
    if (paused) return;
    const t = setInterval(nextSlide, 6500);
    return () => clearInterval(t);
  }, [paused, nextSlide]);

  const slide = HERO_SLIDES[current];
  const featured = slide.featuredSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is Product => Boolean(p));

  // Primary CTA: browse the full collection, or add the featured bottle(s) to the cart
  const handlePrimaryCta = () => {
    if (slide.primaryAction === "collection") {
      applyCatalogFilter({
        tab: "all",
        gender: "all",
        brand: "all",
        note: "all",
        search: "",
        scrollToGrid: true,
      });
      return;
    }
    if (featured.length > 0) {
      featured.forEach((p, i) => addToCart(p, 1, i === featured.length - 1));
    } else {
      document
        .getElementById("catalogue")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Secondary CTA: jump to the best-sellers, or open the featured bottle's quick view
  const handleSecondaryCta = () => {
    if (slide.secondaryAction === "bestsellers") {
      applyCatalogFilter({
        tab: "bestsellers",
        gender: "all",
        brand: "all",
        note: "all",
        search: "",
        scrollToGrid: true,
      });
      return;
    }
    if (featured[0]) setQuickViewProduct(featured[0]);
  };

  // Slide 1 carries its own typographic arrow in the label; other slides get the icon
  const showArrowIcon = !slide.ctaText.includes("→");

  return (
    <section
      className="relative w-full h-[640px] sm:h-[680px] lg:h-[720px] bg-[#0A0A0A] overflow-hidden select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {HERO_SLIDES.map((s, index) => {
        const active = index === current;
        return (
          <div
            key={s.id}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <img
              src={s.image}
              alt={s.headline.replace("\n", " ")}
              className={`w-full h-full object-cover transition-transform duration-[7000ms] ease-out ${
                active ? "scale-105" : "scale-100"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/40" />
          </div>
        );
      })}

      <div className="relative z-20 max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div
            key={slide.id}
            className="lg:col-span-7 space-y-5 sm:space-y-6 animate-[fadeInUp_0.7s_ease-out]"
          >
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/40 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D9BD7F]" strokeWidth={1.6} />
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D9BD7F]">
                {slide.eyebrow}
              </span>
            </div>

            {/* Main headline */}
            <h1 className="font-serif text-[40px] sm:text-5xl md:text-6xl xl:text-[68px] font-semibold text-white leading-[1.04] tracking-tight whitespace-pre-line text-balance">
              {slide.headline}
            </h1>

            {/* Subheadline */}
            <p className="text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl leading-relaxed">
              {slide.subheadline}
            </p>

            {/* Highlight line */}
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-[#D9BD7F] font-medium">
              <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse" />
              {slide.highlightLine}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {/* Primary gold button */}
              <button
                type="button"
                onClick={handlePrimaryCta}
                className="group inline-flex items-center gap-3 px-6 sm:px-9 py-4 rounded-full bg-brushed-gold text-[#0F0F0F] text-xs sm:text-sm font-bold uppercase tracking-[0.16em] shadow-[0_12px_35px_rgba(197,160,89,0.35)] hover:shadow-[0_16px_45px_rgba(197,160,89,0.5)] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>{slide.ctaText}</span>
                {showArrowIcon && (
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                )}
              </button>

              {/* Secondary outline button */}
              <button
                type="button"
                onClick={handleSecondaryCta}
                className="inline-flex items-center justify-center px-6 sm:px-7 py-[15px] rounded-full border border-[#C5A059] bg-transparent text-[#F8F8F8] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] hover:bg-[#C5A059] hover:text-[#0F0F0F] transition-all duration-300 cursor-pointer"
              >
                {slide.secondaryCtaText}
              </button>

              {featured[0] && (
                <a
                  href={buildProductWhatsAppUrl(featured[0].name, featured[0].priceMad)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Commander sur WhatsApp"
                  className="inline-flex items-center justify-center w-[52px] h-[52px] rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform"
                >
                  <WhatsAppIcon className="w-6 h-6" />
                </a>
              )}
            </div>
          </div>

          {/* Spotlight bottles */}
          {featured.length > 0 && (
            <div className="hidden lg:flex lg:col-span-5 justify-end gap-4">
              {featured.map((p) => (
                <div
                  key={p.slug}
                  className={`${featured.length > 1 ? "w-[230px]" : "w-[330px]"} rounded-2xl bg-[#121212]/80 backdrop-blur-xl border border-[#C5A059]/35 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.75)]`}
                >
                  <div
                    onClick={() => setQuickViewProduct(p)}
                    className={`relative ${featured.length > 1 ? "h-56" : "h-64"} rounded-xl overflow-hidden mb-3.5 cursor-pointer group bg-[#0F0F0F]`}
                  >
                    <ProductImage
                      src={p.imagePrimary}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <span className="absolute top-2.5 left-2.5 text-[10px] uppercase tracking-widest text-white bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/15">
                      {p.gender === "Femme"
                        ? "Pour Elle"
                        : p.gender === "Homme"
                        ? "Pour Lui"
                        : "Unisex"}
                    </span>
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#C5A059]">
                    {p.brand}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-white leading-tight">
                    {p.name}
                  </h3>
                  <p className="text-[11px] text-white/60 mt-0.5 line-clamp-1">
                    {p.shortTagline}
                  </p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                    <span className="text-lg font-bold text-[#D9BD7F] tabular-nums">
                      {p.priceMad} MAD
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(p, 1, true)}
                      aria-label={`Ajouter ${p.name} au panier`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-brushed-gold text-[#0F0F0F] text-[11px] font-bold uppercase tracking-wider cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" strokeWidth={2} />
                      Ajouter
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-6 inset-x-0 z-30">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((s, idx) => {
              const active = idx === current;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={`Diapositive ${idx + 1}`}
                  className="group flex items-center gap-2 cursor-pointer"
                >
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      active ? "text-[#D9BD7F]" : "text-white/45 group-hover:text-white/75"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className={`h-[2px] rounded-full transition-all duration-500 ${
                      active ? "w-12 bg-[#C5A059]" : "w-5 bg-white/25 group-hover:bg-white/50"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Précédent"
              className="w-10 h-10 rounded-full border border-[#C5A059]/40 bg-black/50 hover:bg-[#C5A059] text-white hover:text-[#0F0F0F] flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Suivant"
              className="w-10 h-10 rounded-full border border-[#C5A059]/40 bg-black/50 hover:bg-[#C5A059] text-white hover:text-[#0F0F0F] flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
