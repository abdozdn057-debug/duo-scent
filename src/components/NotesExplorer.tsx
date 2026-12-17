"use client";

import React from "react";
import { Sparkles, Check } from "lucide-react";
import { OLFACTORY_NOTES } from "@/lib/catalog-data";
import { useStore } from "@/context/StoreContext";

export function NotesExplorer() {
  const { products, selectedNote, applyCatalogFilter } = useStore();

  const getCountForNote = (noteId: string) =>
    products.filter((p) =>
      p.notesTags.some((tag) => tag.toLowerCase() === noteId.toLowerCase())
    ).length;

  const handleNoteSelect = (noteId: string) => {
    const nextNote = selectedNote === noteId ? "all" : noteId;
    applyCatalogFilter({
      note: nextNote,
      tab: "all",
      scrollToGrid: true,
    });
  };

  return (
    <section
      id="recherche-notes"
      className="py-16 sm:py-20 bg-[#0F0F0F] text-[#F8F8F8] border-y border-[#C5A059]/25 scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-[#C5A059] text-xs uppercase tracking-[0.26em] font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" strokeWidth={1.7} />
              Bibliothèque Olfactive Duo Scent
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#F8F8F8] leading-tight">
              Recherche par Notes Olfactives
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#E8E2D5]/75 max-w-md">
            Sélectionnez une famille aromatique pour filtrer instantanément nos
            créations orientales et françaises selon votre signature préférée.
          </p>
        </div>

        {/* 6 Interactive Visual Note Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {OLFACTORY_NOTES.map((note) => {
            const isSelected = selectedNote === note.id;
            const count = getCountForNote(note.id);

            return (
              <button
                key={note.id}
                type="button"
                onClick={() => handleNoteSelect(note.id)}
                className={`group relative h-52 sm:h-60 rounded-2xl overflow-hidden text-left transition-all duration-500 cursor-pointer border ${
                  isSelected
                    ? "border-[#D9BD7F] ring-2 ring-[#C5A059]/60 -translate-y-1 shadow-[0_18px_40px_rgba(197,160,89,0.28)]"
                    : "border-white/10 hover:border-[#C5A059]/60 hover:-translate-y-1"
                }`}
              >
                <img
                  src={note.image}
                  alt={`Note ${note.label}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${note.accentGradient}`}
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors" />

                {/* Top Arabic calligraphy accent & active badge */}
                <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between">
                  <span className="text-[11px] text-[#D9BD7F]/90 font-medium px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-sm border border-[#C5A059]/30">
                    {note.arabicHint}
                  </span>
                  {isSelected && (
                    <span className="w-6 h-6 rounded-full bg-[#C5A059] text-[#0F0F0F] flex items-center justify-center shadow">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </span>
                  )}
                </div>

                {/* Bottom Note Title & Count */}
                <div className="absolute bottom-4 inset-x-4">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D9BD7F] mb-0.5">
                    {count} {count > 1 ? "parfums" : "parfum"}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#F8F8F8] group-hover:text-[#D9BD7F] transition-colors">
                    {note.label}
                  </h3>
                  <p className="text-[11px] text-[#E8E2D5]/80 line-clamp-2 mt-0.5 leading-snug">
                    {note.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
