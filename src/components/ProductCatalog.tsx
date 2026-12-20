"use client";

import React, { useState, useMemo } from "react";
import { RotateCcw, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";
import { FEATURED_BRANDS, type CatalogTab } from "@/lib/catalog-data";

const PAGE_SIZE = 12;

const COLLECTION_TABS: { id: CatalogTab; label: string }[] = [
  { id: "all", label: "Tous les parfums" },
  { id: "bestsellers", label: "Meilleures Ventes" },
  { id: "promos", label: "Promotions" },
  { id: "new", label: "Nouveautés" },
];

type SortKey = "featured" | "price-asc" | "price-desc" | "discount";

export function ProductCatalog() {
  const {
    products,
    selectedGender,
    selectedBrand,
    selectedNote,
    searchQuery,
    activeTab,
    applyCatalogFilter,
    resetFilters,
  } = useStore();

  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const filterKey = [selectedGender, selectedBrand, selectedNote, searchQuery, activeTab, sortBy].join("|");
  const [pager, setPager] = useState({ key: filterKey, count: PAGE_SIZE });
  const visible = pager.key === filterKey ? pager.count : PAGE_SIZE;

  const matchesGender = (g: string) =>
    selectedGender === "all" ||
    g === selectedGender ||
    (selectedGender === "Homme" && g === "Unisex");

  // Base list (all filters except brand) – used for brand counts
  const baseList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (activeTab === "bestsellers" && !p.isBestSeller) return false;
      if (activeTab === "new" && !p.isNewArrival) return false;
      if (activeTab === "promos" && p.discountPercent <= 0) return false;
      if (!matchesGender(p.gender)) return false;
      if (
        selectedNote !== "all" &&
        !p.notesTags.some((t) => t.toLowerCase() === selectedNote.toLowerCase())
      )
        return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.shortTagline} ${p.notesTags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, activeTab, selectedGender, selectedNote, searchQuery]);

  const filtered = useMemo(() => {
    const list =
      selectedBrand === "all"
        ? [...baseList]
        : baseList.filter((p) => p.brand.toLowerCase() === selectedBrand.toLowerCase());
    if (sortBy === "price-asc") list.sort((a, b) => a.priceMad - b.priceMad);
    else if (sortBy === "price-desc") list.sort((a, b) => b.priceMad - a.priceMad);
    else if (sortBy === "discount") list.sort((a, b) => b.discountPercent - a.discountPercent);
    else list.sort((a, b) => a.sortOrder - b.sortOrder);
    return list;
  }, [baseList, selectedBrand, sortBy]);

  const brandCount = (name: string) => baseList.filter((p) => p.brand === name).length;

  const hasActiveFilters =
    selectedGender !== "all" ||
    selectedBrand !== "all" ||
    selectedNote !== "all" ||
    searchQuery.trim() !== "" ||
    activeTab !== "all";

  const chip = (label: string, onClear: () => void) => (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F0F0F] text-[#D9BD7F] text-xs font-medium">
      {label}
      <button type="button" onClick={onClear} aria-label="Retirer le filtre" className="hover:text-white cursor-pointer">
        <X className="w-3 h-3" />
      </button>
    </span>
  );

  return (
    <section id="catalogue" className="py-16 sm:py-24 bg-[#F8F8F8] scroll-mt-28">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Heading + collection tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.26em] text-[#7A5C22] font-semibold block mb-2">
              {products.length} parfums authentiques • Prix en MAD (د.م.)
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#0F0F0F] leading-tight">
              La Boutique Duo Scent
            </h2>
          </div>
          <div className="flex gap-1.5 p-1.5 rounded-full bg-white border border-black/10 overflow-x-auto self-start lg:self-auto max-w-full">
            {COLLECTION_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => applyCatalogFilter({ tab: t.id, scrollToGrid: false })}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] whitespace-nowrap transition-all cursor-pointer ${
                  activeTab === t.id ? "bg-[#0F0F0F] text-[#D9BD7F] shadow-md" : "text-[#4A4A4A] hover:text-[#0F0F0F]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Brand filter tabs */}
        <div className="mb-6 -mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto">
          <div className="flex gap-2 min-w-max pb-1">
            <button
              type="button"
              onClick={() => applyCatalogFilter({ brand: "all", scrollToGrid: false })}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedBrand === "all"
                  ? "bg-[#0F0F0F] border-[#0F0F0F] text-[#D9BD7F]"
                  : "bg-white border-black/10 text-[#0F0F0F] hover:border-[#C5A059]"
              }`}
            >
              Toutes les marques <span className="opacity-85 tabular-nums">({baseList.length})</span>
            </button>
            {FEATURED_BRANDS.map((b) => {
              const active = selectedBrand === b.name;
              const count = brandCount(b.name);
              return (
                <button
                  key={b.name}
                  type="button"
                  onClick={() => applyCatalogFilter({ brand: active ? "all" : b.name, scrollToGrid: false })}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0F0F0F] border-[#C5A059] text-[#D9BD7F] shadow-md"
                      : count === 0
                      ? "bg-white border-black/5 text-black/55"
                      : "bg-white border-black/10 text-[#0F0F0F] hover:border-[#C5A059]"
                  }`}
                >
                  {b.name} <span className="opacity-85 tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gender + sort toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-black/10">
          <div className="flex flex-wrap items-center gap-2">
            {(["all", "Homme", "Femme", "Unisex"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => applyCatalogFilter({ gender: g, scrollToGrid: false })}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  selectedGender === g
                    ? "bg-[#0F0F0F] text-[#D9BD7F] border-[#0F0F0F]"
                    : "bg-white text-[#3A3A3A] border-black/10 hover:border-[#C5A059]"
                }`}
              >
                {g === "all" ? "Tous" : g === "Homme" ? "Homme & Unisex" : g}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <span className="text-xs text-[#555555] tabular-nums">
              <strong className="text-[#0F0F0F]">{filtered.length}</strong>{" "}
              {filtered.length > 1 ? "parfums" : "parfum"}
            </span>
            <div className="inline-flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-full border border-black/15">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#7A5C22]" strokeWidth={1.7} />
              <select
                aria-label="Trier par"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="bg-transparent text-xs font-medium text-[#0F0F0F] outline-none cursor-pointer"
              >
                <option value="featured">Sélection Duo Scent</option>
                <option value="price-asc">Prix croissant (MAD)</option>
                <option value="price-desc">Prix décroissant (MAD)</option>
                <option value="discount">Meilleures remises</option>
              </select>
            </div>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-8 p-3.5 rounded-xl bg-white border border-[#C5A059]/30">
            <span className="text-xs font-semibold text-[#555] mr-1">Filtres actifs :</span>
            {activeTab !== "all" &&
              chip(COLLECTION_TABS.find((t) => t.id === activeTab)?.label ?? "", () =>
                applyCatalogFilter({ tab: "all", scrollToGrid: false })
              )}
            {selectedGender !== "all" &&
              chip(`Genre : ${selectedGender}`, () => applyCatalogFilter({ gender: "all", scrollToGrid: false }))}
            {selectedBrand !== "all" &&
              chip(`Marque : ${selectedBrand}`, () => applyCatalogFilter({ brand: "all", scrollToGrid: false }))}
            {selectedNote !== "all" &&
              chip(`Note : ${selectedNote}`, () => applyCatalogFilter({ note: "all", scrollToGrid: false }))}
            {searchQuery.trim() !== "" &&
              chip(`Recherche : « ${searchQuery} »`, () => applyCatalogFilter({ search: "", scrollToGrid: false }))}
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A5C22] hover:text-[#0F0F0F] underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Réinitialiser
            </button>
          </div>
        )}

        {filtered.length > 0 ? (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-7">
              {filtered.slice(0, visible).map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
            {visible < filtered.length && (
              <div className="flex flex-col items-center mt-12 gap-2">
                <span className="text-xs text-[#555555] tabular-nums">
                  {Math.min(visible, filtered.length)} sur {filtered.length} parfums affichés
                </span>
                <button
                  type="button"
                  onClick={() => setPager({ key: filterKey, count: visible + PAGE_SIZE })}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#0F0F0F] text-[#D9BD7F] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#C5A059] hover:text-[#0F0F0F] transition-colors cursor-pointer"
                >
                  Afficher plus de parfums
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-2xl border border-black/10 p-12 text-center max-w-lg mx-auto">
            <h3 className="font-serif text-2xl font-semibold text-[#0F0F0F]">Aucun parfum trouvé</h3>
            <p className="text-sm text-[#555555] mt-2 mb-6">
              Essayez une autre marque ou une autre note olfactive.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-3 rounded-full bg-[#0F0F0F] text-[#D9BD7F] text-xs font-bold uppercase tracking-widest hover:bg-[#C5A059] hover:text-[#0F0F0F] transition-colors cursor-pointer"
            >
              Afficher toute la collection
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
