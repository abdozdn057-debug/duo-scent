"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function DualGenderBanners() {
  const { applyCatalogFilter, selectedGender } = useStore();

  return (
    <section className="py-14 sm:py-20 bg-[#F8F8F8]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Collection Pour Lui */}
          <div
            onClick={() =>
              applyCatalogFilter({
                gender: "Homme",
                brand: "all",
                note: "all",
                tab: "all",
                scrollToGrid: true,
              })
            }
            className={`group relative h-[380px] sm:h-[430px] rounded-2xl overflow-hidden cursor-pointer border transition-all duration-500 shadow-[0_18px_45px_rgba(11,11,13,0.12)] ${
              selectedGender === "Homme"
                ? "border-[#C5A059] ring-2 ring-[#C5A059]/40"
                : "border-[#0F0F0F]/10 hover:border-[#C5A059]/60"
            }`}
          >
            <img
              src="https://images.pexels.com/photos/38727784/pexels-photo-38727784.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"
              alt="Collection Pour Lui – Duo Scent Maroc"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/85 via-[#09090B]/35 to-transparent" />

            <div className="absolute inset-0 p-7 sm:p-10 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-[#0F0F0F]/75 border border-[#C5A059]/45 text-[10px] uppercase tracking-[0.24em] text-[#D9BD7F] font-semibold backdrop-blur-sm">
                  Signatures Masculines
                </span>
                <span className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#C5A059] text-[#F8F8F8] group-hover:text-[#0F0F0F] border border-white/20 flex items-center justify-center transition-all">
                  <ArrowUpRight className="w-5 h-5" strokeWidth={1.8} />
                </span>
              </div>

              <div className="max-w-md space-y-3">
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#F8F8F8] leading-tight">
                  Collection Pour Lui
                </h2>
                <p className="text-xs sm:text-sm text-[#E8E2D5]/80 leading-relaxed">
                  25 signatures Homme & Unisex : 9pm Night Out, Liquid Brun, The
                  Kingdom, His Confession, Rayhaan Ocean Rush, Bois De Bois…
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brushed-gold text-[#0F0F0F] text-xs font-bold uppercase tracking-[0.15em] group-hover:translate-x-1 transition-transform">
                    Découvrir Pour Lui
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Collection Pour Elle */}
          <div
            onClick={() =>
              applyCatalogFilter({
                gender: "Femme",
                brand: "all",
                note: "all",
                tab: "all",
                scrollToGrid: true,
              })
            }
            className={`group relative h-[380px] sm:h-[430px] rounded-2xl overflow-hidden cursor-pointer border transition-all duration-500 shadow-[0_18px_45px_rgba(11,11,13,0.12)] ${
              selectedGender === "Femme"
                ? "border-[#C5A059] ring-2 ring-[#C5A059]/40"
                : "border-[#0F0F0F]/10 hover:border-[#C5A059]/60"
            }`}
          >
            <img
              src="https://images.pexels.com/photos/21574949/pexels-photo-21574949.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"
              alt="Collection Pour Elle – Duo Scent Maroc"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/85 via-[#09090B]/35 to-transparent" />

            <div className="absolute inset-0 p-7 sm:p-10 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-[#0F0F0F]/75 border border-[#C5A059]/45 text-[10px] uppercase tracking-[0.24em] text-[#D9BD7F] font-semibold backdrop-blur-sm">
                  Élixirs Féminins
                </span>
                <span className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#C5A059] text-[#F8F8F8] group-hover:text-[#0F0F0F] border border-white/20 flex items-center justify-center transition-all">
                  <ArrowUpRight className="w-5 h-5" strokeWidth={1.8} />
                </span>
              </div>

              <div className="max-w-md space-y-3">
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#F8F8F8] leading-tight">
                  Collection Pour Elle
                </h2>
                <p className="text-xs sm:text-sm text-[#E8E2D5]/80 leading-relaxed">
                  18 élixirs féminins : Her Confession, Yara Elixir, Atheeri,
                  Lattafa Haya, Eclaire Pistache, Noor de Riiffs…
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brushed-gold text-[#0F0F0F] text-xs font-bold uppercase tracking-[0.15em] group-hover:translate-x-1 transition-transform">
                    Découvrir Pour Elle
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
