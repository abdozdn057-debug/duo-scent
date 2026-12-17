"use client";

import React from "react";
import { Sparkles, Award, Droplets, Clock } from "lucide-react";
import { FEATURED_BRANDS, BRAND_TAGLINE, BRAND_TAGLINE_FR, WHATSAPP_INFO_URL } from "@/lib/catalog-data";
import { useStore } from "@/context/StoreContext";
import { WhatsAppIcon } from "./icons";

export function SignatureBanner() {
  const { applyCatalogFilter, selectedBrand, products } = useStore();

  return (
    <>
      {/* Marques */}
      <section id="marques" className="py-12 bg-white border-y border-black/[0.07] scroll-mt-28">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-center text-[11px] uppercase tracking-[0.28em] text-[#7A5E26] font-semibold mb-7">
            Nos Maisons de Parfumerie Officielles
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5 sm:gap-3">
            {FEATURED_BRANDS.map((brand) => {
              const active = selectedBrand === brand.name;
              const count = products.filter((p) => p.brand === brand.name).length;
              return (
                <button
                  key={brand.name}
                  type="button"
                  onClick={() => applyCatalogFilter({ brand: active ? "all" : brand.name, scrollToGrid: true })}
                  className={`group p-3 sm:p-4 rounded-xl border text-center transition-all cursor-pointer ${
                    active
                      ? "bg-[#0F0F0F] border-[#C5A059] text-[#D9BD7F] shadow-lg"
                      : "bg-[#F8F8F8] hover:bg-[#0F0F0F] border-black/10 hover:border-[#C5A059] text-[#0F0F0F] hover:text-white"
                  }`}
                >
                  <span className="block font-serif text-base sm:text-lg font-semibold leading-tight group-hover:text-[#D9BD7F] transition-colors">
                    {brand.name}
                  </span>
                  <span className={`block text-[9px] sm:text-[10px] uppercase tracking-[0.14em] mt-1 ${active ? "text-white/60" : "text-[#7A5E26] group-hover:text-white/60"}`}>
                    {count} {count > 1 ? "parfums" : "parfum"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* À Propos – Signature */}
      <section id="a-propos" className="relative py-20 sm:py-28 bg-[#0F0F0F] overflow-hidden scroll-mt-28">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.pexels.com/photos/10924522/pexels-photo-10924522.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1800"
            alt="L'univers Duo Scent"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F0F] via-[#0F0F0F]/90 to-[#0F0F0F]/80" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="rounded-3xl border border-[#C5A059]/35 bg-[#141414]/80 backdrop-blur-md p-8 sm:p-14 text-center shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/40 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#D9BD7F]" strokeWidth={1.7} />
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9BD7F] font-semibold">
                À Propos de Duo Scent
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1]">
              <span className="italic text-brushed-gold">{BRAND_TAGLINE}</span>
            </h2>
            <p className="font-serif text-xl sm:text-2xl text-white/70 mt-3 italic">{BRAND_TAGLINE_FR}</p>

            <p className="text-sm sm:text-base lg:text-lg text-white/75 max-w-3xl mx-auto mt-6 leading-relaxed">
              Duo Scent est née de la rencontre de deux passionnés de parfumerie, unis par une même
              vision : rendre les plus belles créations orientales et d’inspiration française
              accessibles partout au Maroc. Chaque flacon est sélectionné avec exigence, 100%
              authentique, livré rapidement et payable à la livraison.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-10 border-t border-[#C5A059]/20 text-left">
              {[
                { icon: Clock, title: "Tenue longue durée", text: "Des Eaux de Parfum concentrées pour un sillage présent du matin au soir." },
                { icon: Award, title: "Authenticité certifiée", text: "Flacons originaux scellés, issus des distributeurs officiels des maisons." },
                { icon: Droplets, title: "Orient & Occident", text: "Vanille, oud, ambre, agrumes et fleurs : la parfumerie de deux mondes." },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/35 flex items-center justify-center shrink-0 text-[#D9BD7F]">
                    <Icon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-white">{title}</h3>
                    <p className="text-xs text-white/65 mt-1 leading-relaxed">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={WHATSAPP_INFO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 mt-10 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1FB959] text-white text-xs font-bold uppercase tracking-widest shadow-lg transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Parler à un conseiller
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
