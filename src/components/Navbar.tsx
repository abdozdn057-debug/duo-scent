"use client";

import React, { useState, useRef, useEffect } from "react";
import { ProductImage } from "./ProductImage";
import {
  Search,
  Heart,
  ShoppingBag,
  ChevronDown,
  Menu,
  X,
  Truck,
  ShieldCheck,
  PackageSearch,
  Sparkles,
  Droplets,
  Plus,
  Minus,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  FEATURED_BRANDS,
  WHATSAPP_DISPLAY,
  WHATSAPP_INFO_URL,
  BRAND_TAGLINE,
} from "@/lib/catalog-data";
import { WhatsAppIcon } from "./icons";

export function Navbar() {
  const {
    products,
    totalItemsCount,
    subtotalMad,
    wishlistSlugs,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsOrderTrackerOpen,
    setQuickViewProduct,
    selectedGender,
    selectedBrand,
    searchQuery,
    setSearchQuery,
    applyCatalogFilter,
    resetFilters,
  } = useStore();

  const [isBrandsOpen, setIsBrandsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileBrandsExpanded, setMobileBrandsExpanded] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const brandsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
      if (brandsRef.current && !brandsRef.current.contains(e.target as Node)) {
        setIsBrandsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // Lock background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const liveSearchMatches = searchQuery.trim()
    ? products
        .filter((p) => {
          const q = searchQuery.toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.shortTagline.toLowerCase().includes(q) ||
            p.notesTags.some((n) => n.toLowerCase().includes(q))
          );
        })
        .slice(0, 5)
    : [];

  const handleNavHome = () => {
    resetFilters();
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleGenderClick = (gender: string) => {
    applyCatalogFilter({
      gender,
      brand: "all",
      note: "all",
      tab: "all",
      scrollToGrid: true,
    });
    setIsMobileMenuOpen(false);
  };

  const handlePromoClick = () => {
    applyCatalogFilter({
      gender: "all",
      brand: "all",
      note: "all",
      tab: "promos",
      search: "",
      scrollToGrid: true,
    });
    setIsMobileMenuOpen(false);
  };

  const handleDecantsClick = () => {
    applyCatalogFilter({
      gender: "all",
      brand: "all",
      note: "all",
      tab: "all",
      search: "",
      scrollToGrid: true,
    });
    setIsMobileMenuOpen(false);
  };

  const handleBrandClick = (brandName: string) => {
    applyCatalogFilter({
      brand: brandName,
      gender: "all",
      note: "all",
      tab: "all",
      scrollToGrid: true,
    });
    setIsBrandsOpen(false);
    setIsMobileMenuOpen(false);
  };

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
      {/* Top Moroccan Luxury Announcement Bar */}
      <div className="bg-[#141418] border-b border-[#C5A059]/20 text-[11px] sm:text-xs text-[#E8E2D5] tracking-wider">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <Truck className="w-3.5 h-3.5 text-[#C5A059] shrink-0" strokeWidth={1.6} />
            <span className="truncate">
              <strong className="text-[#D9BD7F] font-semibold">
                LIVRAISON GRATUITE DÈS 400 MAD (د.م.)
              </strong>{" "}
              - Décants 10ml dès 50 MAD • Paiement à la livraison
            </span>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-[#C5A059]">
              <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.6} />
              100% Authentiques
            </span>
            <a
              href={WHATSAPP_INFO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white hover:text-[#25D366] transition-colors font-semibold"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span className="hidden sm:inline">Service client WhatsApp :</span>
              <span className="tabular-nums">{WHATSAPP_DISPLAY}</span>
            </a>
            <button
              type="button"
              onClick={() => setIsOrderTrackerOpen(true)}
              className="hidden md:inline-flex items-center gap-1.5 text-[#E8E2D5]/80 hover:text-[#D9BD7F] transition-colors cursor-pointer"
            >
              <PackageSearch className="w-3.5 h-3.5 text-[#C5A059]" strokeWidth={1.6} />
              Suivre ma commande
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Obsidian Navigation */}
      <div className="bg-[#0F0F0F]/95 backdrop-blur-md border-b border-[#C5A059]/25">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-3">
          {/* Left: Mobile Menu Button + Duo Scent Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
              className="xl:hidden p-2 text-[#F8F8F8] hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" strokeWidth={1.4} />
              ) : (
                <Menu className="w-6 h-6" strokeWidth={1.4} />
              )}
            </button>

            <button
              type="button"
              onClick={handleNavHome}
              className="group flex items-center gap-3 text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full border border-[#C5A059]/50 bg-gradient-to-br from-[#1C1812] to-[#0F0F0F] flex items-center justify-center shadow-[0_0_20px_rgba(197,160,89,0.18)] group-hover:border-[#D9BD7F] transition-all">
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  className="w-6 h-6 text-[#C5A059]"
                >
                  <rect
                    x="7"
                    y="12"
                    width="10"
                    height="17"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <rect
                    x="10"
                    y="8"
                    width="4"
                    height="4"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                  <rect
                    x="19"
                    y="10"
                    width="10"
                    height="19"
                    rx="1.5"
                    stroke="#D9BD7F"
                    strokeWidth="1.4"
                    fill="rgba(197,160,89,0.12)"
                  />
                  <rect
                    x="22"
                    y="6"
                    width="4"
                    height="4"
                    stroke="#D9BD7F"
                    strokeWidth="1.3"
                  />
                </svg>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-[26px] font-semibold tracking-[0.18em] text-[#F8F8F8] leading-none group-hover:text-[#D9BD7F] transition-colors">
                  DUO SCENT
                </span>
                <span className="block text-[9px] uppercase tracking-[0.2em] text-[#C5A059] mt-1">
                  {BRAND_TAGLINE}
                </span>
              </div>
            </button>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-5 2xl:gap-7 text-[12px] font-medium tracking-[0.08em] uppercase text-[#E8E2D5]">
            <button
              type="button"
              onClick={handleNavHome}
              className={`py-2 transition-colors relative cursor-pointer ${
                selectedGender === "all" && selectedBrand === "all"
                  ? "text-[#D9BD7F]"
                  : "hover:text-[#D9BD7F]"
              }`}
            >
              Accueil
            </button>

            <button
              type="button"
              onClick={() => handleGenderClick("Homme")}
              className={`py-2 transition-colors cursor-pointer ${
                selectedGender === "Homme"
                  ? "text-[#D9BD7F] border-b border-[#C5A059]"
                  : "hover:text-[#D9BD7F]"
              }`}
            >
              Homme
            </button>

            <button
              type="button"
              onClick={() => handleGenderClick("Femme")}
              className={`py-2 transition-colors cursor-pointer ${
                selectedGender === "Femme"
                  ? "text-[#D9BD7F] border-b border-[#C5A059]"
                  : "hover:text-[#D9BD7F]"
              }`}
            >
              Femme
            </button>

            <button
              type="button"
              onClick={() => handleGenderClick("Unisex")}
              className={`py-2 transition-colors cursor-pointer ${
                selectedGender === "Unisex"
                  ? "text-[#D9BD7F] border-b border-[#C5A059]"
                  : "hover:text-[#D9BD7F]"
              }`}
            >
              Unisex
            </button>

            {/* NEW: -33% Promo Link on Desktop */}
            <button
              type="button"
              onClick={handlePromoClick}
              className="py-2 text-[#EF4444] hover:text-[#F87171] font-semibold transition-colors cursor-pointer"
            >
              -33% Offres
            </button>

            <button
              type="button"
              onClick={handleDecantsClick}
              className="py-1.5 px-3 rounded-full border border-[#C5A059]/45 bg-[#C5A059]/10 hover:bg-[#C5A059] text-[#D9BD7F] hover:text-[#0F0F0F] transition-all inline-flex items-center gap-1.5 font-semibold cursor-pointer"
            >
              <Droplets className="w-3.5 h-3.5" strokeWidth={1.8} />
              Décants
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("recherche-notes")}
              className="py-2 hover:text-[#D9BD7F] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" strokeWidth={1.6} />
              Recherche par Notes
            </button>

            {/* Marques Mega Dropdown */}
            <div
              ref={brandsRef}
              className="relative"
              onMouseEnter={() => setIsBrandsOpen(true)}
              onMouseLeave={() => setIsBrandsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsBrandsOpen((prev) => !prev)}
                className={`py-2 inline-flex items-center gap-1 transition-colors cursor-pointer ${
                  selectedBrand !== "all"
                    ? "text-[#D9BD7F]"
                    : "hover:text-[#D9BD7F]"
                }`}
              >
                Marques
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isBrandsOpen ? "rotate-180 text-[#C5A059]" : ""
                  }`}
                  strokeWidth={1.6}
                />
              </button>

              {isBrandsOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[540px] z-50">
                  <div className="bg-[#111115] border border-[#C5A059]/35 rounded-xl p-5 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                      <span className="text-[11px] tracking-[0.2em] text-[#C5A059] uppercase font-semibold">
                        Maisons de Parfumerie Officielles
                      </span>
                      <button
                        type="button"
                        onClick={() => handleBrandClick("all")}
                        className="text-[11px] text-[#E8E2D5]/70 hover:text-[#D9BD7F] underline cursor-pointer"
                      >
                        Voir tout
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      {FEATURED_BRANDS.map((b) => (
                        <button
                          key={b.name}
                          type="button"
                          onClick={() => handleBrandClick(b.name)}
                          className={`group text-left p-3 rounded-lg border transition-all cursor-pointer ${
                            selectedBrand === b.name
                              ? "border-[#C5A059] bg-[#C5A059]/10"
                              : "border-white/5 bg-white/[0.02] hover:border-[#C5A059]/40 hover:bg-white/[0.05]"
                          }`}
                        >
                          <div className="font-serif text-base font-semibold text-[#F8F8F8] group-hover:text-[#D9BD7F] tracking-normal normal-case">
                            {b.name}
                          </div>
                          <div className="text-[10px] text-[#C5A059]/80 tracking-wider mt-0.5">
                            {b.origin}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("contact-conciergerie")}
              className="py-2 hover:text-[#D9BD7F] transition-colors cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("a-propos")}
              className="py-2 hover:text-[#D9BD7F] transition-colors cursor-pointer"
            >
              À Propos
            </button>
          </nav>

          {/* Right: Search Bar + Wishlist + Cart Drawer */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div ref={searchRef} className="relative">
              <div className="hidden md:flex items-center bg-white/[0.06] hover:bg-white/[0.09] focus-within:bg-white/[0.11] border border-[#C5A059]/30 focus-within:border-[#C5A059] rounded-full px-3.5 py-1.5 transition-all w-44 lg:w-56">
                <Search
                  className="w-4 h-4 text-[#C5A059] shrink-0"
                  strokeWidth={1.6}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setIsSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      applyCatalogFilter({
                        search: searchQuery,
                        tab: "all",
                        scrollToGrid: true,
                      });
                      setIsSearchOpen(false);
                    }
                  }}
                  placeholder="Rechercher un parfum..."
                  className="bg-transparent border-none outline-none text-xs text-[#F8F8F8] placeholder:text-[#E8E2D5]/45 pl-2 w-full"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Effacer"
                    className="text-[#E8E2D5]/60 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setIsSearchOpen((prev) => !prev)}
                aria-label="Rechercher"
                className="md:hidden p-2.5 rounded-full text-[#F8F8F8] hover:text-[#D9BD7F] hover:bg-white/5 transition-colors cursor-pointer"
              >
                <Search className="w-5 h-5" strokeWidth={1.6} />
              </button>

              {isSearchOpen && (
                <div className="fixed md:absolute inset-x-4 md:inset-x-auto md:right-0 top-[122px] md:top-full md:mt-3 md:w-96 bg-[#111115] border border-[#C5A059]/40 rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.85)] p-4 z-50">
                  <div className="md:hidden flex items-center bg-white/[0.07] border border-[#C5A059]/40 rounded-lg px-3 py-2 mb-3">
                    <Search className="w-4 h-4 text-[#C5A059]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Ex: Liquid Brun, Lattafa, Vanille..."
                      autoFocus
                      className="bg-transparent border-none outline-none text-sm text-[#F8F8F8] placeholder:text-[#E8E2D5]/45 pl-2 w-full"
                    />
                  </div>

                  {searchQuery.trim() === "" ? (
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A059] mb-2.5">
                        Recherches populaires au Maroc
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          "9pm",
                          "Liquid Brun",
                          "Confession",
                          "Rayhaan",
                          "Eclaire",
                          "Vanille",
                        ].map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => {
                              setSearchQuery(term);
                              applyCatalogFilter({
                                search: term,
                                tab: "all",
                                scrollToGrid: true,
                              });
                              setIsSearchOpen(false);
                            }}
                            className="text-xs px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-[#C5A059]/20 text-[#F8F8F8] border border-white/10 hover:border-[#C5A059]/50 transition-colors cursor-pointer"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : liveSearchMatches.length > 0 ? (
                    <div className="space-y-2.5">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#C5A059]">
                        Résultats ({liveSearchMatches.length})
                      </p>
                      {liveSearchMatches.map((item) => (
                        <button
                          key={item.slug}
                          type="button"
                          onClick={() => {
                            setQuickViewProduct(item);
                            setIsSearchOpen(false);
                          }}
                          className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white/[0.06] transition-colors text-left cursor-pointer"
                        >
                          <ProductImage
                            src={item.imagePrimary}
                            alt={item.name}
                            className="w-12 h-14 object-cover rounded-md border border-white/10 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[10px] uppercase tracking-wider text-[#C5A059]">
                              {item.brand}
                            </p>
                            <p className="text-sm font-serif font-semibold text-[#F8F8F8] truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#E8E2D5]/60 truncate">
                              {item.notesTags.join(" • ")}
                            </p>
                          </div>
                          <div className="text-right shrink-0 tabular-nums">
                            <span className="block text-sm font-semibold text-[#D9BD7F]">
                              {item.priceMad} MAD
                            </span>
                            <span className="block text-[11px] text-white/40 line-through">
                              {item.originalPriceMad} MAD
                            </span>
                          </div>
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          applyCatalogFilter({
                            search: searchQuery,
                            tab: "all",
                            scrollToGrid: true,
                          });
                          setIsSearchOpen(false);
                        }}
                        className="w-full py-2 text-center text-xs font-semibold uppercase tracking-widest text-[#0F0F0F] bg-brushed-gold rounded-lg hover:opacity-95 transition-opacity cursor-pointer"
                      >
                        Voir tous les résultats dans la boutique
                      </button>
                    </div>
                  ) : (
                    <p className="text-xs text-[#E8E2D5]/70 py-3 text-center">
                      Aucun parfum ne correspond à « {searchQuery} ».
                    </p>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Liste d'envies"
              className="relative p-2.5 rounded-full text-[#F8F8F8] hover:text-[#D9BD7F] hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Heart className="w-5 h-5" strokeWidth={1.6} />
              {wishlistSlugs.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C5A059] text-[#0F0F0F] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {wishlistSlugs.length}
                </span>
              )}
            </button>

            <button
              id="cart-icon"
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="group flex items-center gap-2.5 pl-3 pr-3.5 py-2 rounded-full bg-gradient-to-r from-[#C5A059]/15 to-[#C5A059]/25 hover:from-[#C5A059]/25 hover:to-[#C5A059]/35 border border-[#C5A059]/45 transition-all cursor-pointer"
            >
              <div className="relative">
                <ShoppingBag
                  className="w-5 h-5 text-[#D9BD7F]"
                  strokeWidth={1.6}
                />
                <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C5A059] text-[#0F0F0F] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {totalItemsCount}
                </span>
              </div>
              <div className="hidden sm:block text-left leading-tight pl-1">
                <span className="block text-[10px] uppercase tracking-wider text-[#E8E2D5]/70">
                  Panier
                </span>
                <span className="block text-xs font-semibold text-[#F8F8F8] tabular-nums">
                  {subtotalMad} MAD
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Full-Screen Zara-Inspired Editorial Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 top-[116px] z-50 bg-[#0A0A0A] flex flex-col justify-between overflow-y-auto px-6 sm:px-8 pt-6 pb-10">
          <div>
            {/* Top Minimalist Gender Tabs */}
            <div className="flex items-center gap-7 pb-4 border-b border-white/10">
              {["Homme", "Femme", "Unisex"].map((gender) => (
                <button
                  key={gender}
                  type="button"
                  onClick={() => handleGenderClick(gender)}
                  className={`pb-2 -mb-[17px] text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                    selectedGender === gender
                      ? "text-[#F8F8F8] font-medium border-b border-[#C5A059]"
                      : "text-white/45 hover:text-[#F8F8F8]"
                  }`}
                >
                  {gender}
                </button>
              ))}
            </div>

            {/* Zara-Style Numbered Editorial Layout */}
            <div className="mt-8 space-y-7">
              {/* |01| NEW IN */}
              <div className="grid grid-cols-[72px_1fr] items-baseline gap-4">
                <span className="text-[11px] tracking-[0.18em] text-white/40 uppercase">
                  |01|
                </span>
                <div className="space-y-3.5">
                  <button
                    type="button"
                    onClick={handleNavHome}
                    className="block text-left text-[15px] uppercase tracking-[0.16em] text-[#F8F8F8] hover:text-[#D9BD7F] transition-colors cursor-pointer"
                  >
                    Accueil
                  </button>
                  <button
                    type="button"
                    onClick={handleDecantsClick}
                    className="flex items-baseline gap-2.5 text-left group cursor-pointer"
                  >
                    <span className="text-[15px] uppercase tracking-[0.16em] text-[#F8F8F8] group-hover:text-[#D9BD7F] transition-colors">
                      Décants 10ml
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.18em] text-[#C5A059]">
                      Dès 50 MAD
                    </span>
                  </button>
                </div>
              </div>

              {/* |02| SPECIAL OFFERS (-33% IN RED LIKE ZARA) */}
              <div className="grid grid-cols-[72px_1fr] items-baseline gap-4">
                <span className="text-[11px] tracking-[0.18em] text-white/40 uppercase">
                  |02|
                </span>
                <button
                  type="button"
                  onClick={handlePromoClick}
                  className="text-left group cursor-pointer"
                >
                  <span className="block text-[15px] uppercase tracking-[0.16em] text-[#EF4444] group-hover:text-[#F87171] font-medium transition-colors leading-relaxed">
                    -33% SUR UNE SÉLECTION
                    <br />
                    DE PARFUMS
                  </span>
                </button>
              </div>

              {/* |03| COLLECTION */}
              <div className="grid grid-cols-[72px_1fr] items-baseline gap-4">
                <span className="text-[11px] tracking-[0.18em] text-white/40 uppercase">
                  |03|
                </span>
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection("recherche-notes")}
                    className="block text-left text-[15px] uppercase tracking-[0.16em] text-[#F8F8F8] hover:text-[#D9BD7F] transition-colors cursor-pointer"
                  >
                    Recherche par Notes
                  </button>

                  {/* Minimalist Brands Accordion (+/-) */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setMobileBrandsExpanded((prev) => !prev)}
                      className="w-full flex items-center justify-between text-left group cursor-pointer"
                    >
                      <span className="text-[15px] uppercase tracking-[0.16em] text-[#F8F8F8] group-hover:text-[#D9BD7F] transition-colors">
                        Marques
                      </span>
                      {mobileBrandsExpanded ? (
                        <Minus className="w-4 h-4 text-[#C5A059]" strokeWidth={1.5} />
                      ) : (
                        <Plus className="w-4 h-4 text-white/50 group-hover:text-[#C5A059]" strokeWidth={1.5} />
                      )}
                    </button>

                    {mobileBrandsExpanded && (
                      <div className="pt-4 grid grid-cols-2 gap-y-3.5 gap-x-4">
                        {FEATURED_BRANDS.map((b) => (
                          <button
                            key={b.name}
                            type="button"
                            onClick={() => handleBrandClick(b.name)}
                            className="text-left group cursor-pointer"
                          >
                            <span className="block text-xs uppercase tracking-[0.12em] text-[#E8E2D5] group-hover:text-[#D9BD7F] transition-colors">
                              {b.name}
                            </span>
                            <span className="block text-[9px] uppercase tracking-[0.16em] text-white/35 mt-0.5">
                              {b.origin}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Minimalist Utility Footer */}
          <div className="pt-8 mt-10 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.2em] text-white/55">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsOrderTrackerOpen(true);
                }}
                className="text-[#C5A059] hover:text-[#D9BD7F] transition-colors cursor-pointer"
              >
                Suivre ma commande
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("contact-conciergerie")}
                className="hover:text-[#F8F8F8] transition-colors cursor-pointer"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("a-propos")}
                className="hover:text-[#F8F8F8] transition-colors cursor-pointer"
              >
                À Propos
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
