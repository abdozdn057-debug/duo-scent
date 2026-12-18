import React from "react";
import type { PerfumeNotes } from "@/lib/catalog-data";

const TIERS = [
  { key: "top", label: "Tête", long: "Notes de Tête" },
  { key: "heart", label: "Cœur", long: "Notes de Cœur" },
  { key: "base", label: "Fond", long: "Notes de Fond" },
] as const;

function getRows(notes: PerfumeNotes) {
  return TIERS.map((t) => ({ ...t, items: notes[t.key] })).filter(
    (r) => r.items.length > 0
  );
}

/** Notes compactes (Tête / Cœur / Fond) pour la carte produit. */
export function NotesPreview({ notes }: { notes: PerfumeNotes }) {
  const rows = getRows(notes);
  if (rows.length === 0) return null;

  return (
    <dl className="mt-2.5 space-y-1">
      {rows.map((r) => (
        <div key={r.key} className="flex items-baseline gap-2">
          <dt className="w-9 shrink-0 text-[9px] font-bold uppercase tracking-[0.12em] text-[#9A7836]">
            {r.label}
          </dt>
          <dd
            className="min-w-0 flex-1 truncate text-[11px] text-[#4A4A4A]"
            title={r.items.join(", ")}
          >
            {r.items.join(", ")}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Pyramide olfactive détaillée pour l'aperçu rapide. */
export function NotesPyramid({ notes }: { notes: PerfumeNotes }) {
  const rows = getRows(notes);
  if (rows.length === 0) return null;

  return (
    <div className="p-4 rounded-xl bg-[#F1F1F1] border border-[#C5A059]/25">
      <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#7A5E26] mb-3">
        Pyramide Olfactive
      </p>
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.key} className="border-l-2 border-[#C5A059]/60 pl-3">
            <span className="block text-xs font-semibold text-[#0F0F0F]">
              {r.long}
            </span>
            <ul className="mt-1.5 flex flex-wrap gap-1.5">
              {r.items.map((item) => (
                <li
                  key={item}
                  className="px-2.5 py-0.5 rounded-full bg-white border border-[#C5A059]/40 text-[11px] text-[#4A4742]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function SimilarityBar({ value }: { value: number }) {
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-label={`Similarité olfactive : ${value}%`}
      className="h-1 w-full overflow-hidden rounded-full bg-white/10"
    >
      <div
        className="h-full rounded-full bg-brushed-gold transition-[width] duration-700 ease-out"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

interface InspiredByBadgeProps {
  inspiredBy?: string;
  similarity?: number;
  variant?: "compact" | "full";
}

/**
 * Badge « Inspiré de ». N'affiche rien sans `inspiredBy`.
 * La pastille et la barre n'apparaissent que si `similarity` est renseignée.
 */
export function InspiredByBadge({
  inspiredBy,
  similarity,
  variant = "compact",
}: InspiredByBadgeProps) {
  if (!inspiredBy) return null;
  const full = variant === "full";

  return (
    <div
      className={`rounded-xl border border-[#C5A059]/40 bg-gradient-to-br from-[#0F0F0F] via-[#15130E] to-[#1F1A0F] ${
        full ? "p-4" : "px-3 py-2.5"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
          Inspiré de
        </span>
        {similarity !== undefined && (
          <span className="shrink-0 rounded-full bg-brushed-gold px-2 py-0.5 text-[10px] font-bold tabular-nums text-[#0F0F0F]">
            {similarity}% similaire
          </span>
        )}
      </div>

      <p
        className={
          full
            ? "mt-1 font-serif text-xl font-semibold leading-snug text-white"
            : "mt-0.5 line-clamp-1 text-[11px] font-semibold text-[#F8F8F8]"
        }
      >
        {inspiredBy}
      </p>

      {similarity !== undefined && (
        <div className={full ? "mt-3" : "mt-2"}>
          <SimilarityBar value={similarity} />
        </div>
      )}

      {full && (
        <p className="mt-3 text-[10px] leading-relaxed text-white/50">
          Comparaison olfactive indicative. Les marques citées appartiennent à
          leurs propriétaires respectifs et ne sont pas affiliées à Duo Scent.
        </p>
      )}
    </div>
  );
}
