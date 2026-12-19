"use client";

import React, { useState } from "react";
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

/* ------------------------------------------------------------------ */
/* Visuels des ingrédients                                             */
/* ------------------------------------------------------------------ */
type IconKey =
  | "flower"
  | "pod"
  | "stick"
  | "spice"
  | "citrus"
  | "fruit"
  | "nut"
  | "leaf"
  | "drop"
  | "leather"
  | "smoke"
  | "wood"
  | "amber"
  | "sweet"
  | "musk";

/**
 * Correspondance ingrédient → icône. Les mots-clés sont comparés sans accents
 * ni majuscules ; la première règle qui correspond l'emporte (l'ordre compte).
 * Pour ajouter un ingrédient : ajoutez un mot-clé à la bonne règle.
 */
export const NOTE_VISUALS: { icon: IconKey; keywords: string[] }[] = [
  { icon: "flower", keywords: ["fleur", "floral", "rose", "jasmin", "tubereuse", "pivoine", "iris", "muguet", "lys", "neroli", "ylang"] },
  { icon: "pod", keywords: ["vanill", "tonka"] },
  { icon: "stick", keywords: ["cannelle"] },
  { icon: "spice", keywords: ["epic", "poivre", "cardamome", "safran", "gingembre", "cumin", "clou de"] },
  { icon: "citrus", keywords: ["bergamote", "citron", "agrume", "orange", "mandarine", "pamplemousse"] },
  { icon: "fruit", keywords: ["pomme", "fruit", "fraise", "cerise", "ananas", "banane", "pasteque", "peche", "poire", "framboise", "tropic"] },
  { icon: "nut", keywords: ["amande", "pistache", "chataigne", "noisette", "noix", "coco"] },
  { icon: "leaf", keywords: ["lavande", "vert", "aromatique", "menthe", "basilic", "sauge", "feuille"] },
  { icon: "drop", keywords: ["aquatique", "marin", "ocean", "frais", "ambroxan", "champagne"] },
  { icon: "leather", keywords: ["cuir", "daim"] },
  { icon: "smoke", keywords: ["fume", "tabac"] },
  { icon: "wood", keywords: ["bois", "cedre", "santal", "agar", "ebene", "vetiver", "patchouli", "oud"] },
  { icon: "amber", keywords: ["ambre", "encens", "oriental", "resine", "benjoin", "myrrhe"] },
  { icon: "sweet", keywords: ["sucre", "caramel", "chocolat", "creme", "gourmand", "miel", "praline"] },
  { icon: "musk", keywords: ["musc"] },
];

/**
 * Photos facultatives (clé = nom normalisé de l'ingrédient, ex. "vanille").
 * Si l'URL ne charge pas, l'icône prend automatiquement le relais.
 */
export const NOTE_IMAGES: Record<string, string> = {};

const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "'")
    .toLowerCase()
    .trim();

export function getNoteVisual(name: string): {
  icon: IconKey | null;
  image?: string;
  initials: string;
} {
  const key = normalize(name);
  const rule = NOTE_VISUALS.find((r) => r.keywords.some((k) => key.includes(k)));
  const words = name.trim().split(/\s+/).filter(Boolean);
  const initials = (
    words.length > 1 ? words[0][0] + words[1][0] : (words[0] ?? "").slice(0, 2)
  ).toUpperCase();
  return { icon: rule?.icon ?? null, image: NOTE_IMAGES[key], initials };
}

const ICON_PATHS: Record<IconKey, React.ReactNode> = {
  flower: (
    <>
      <circle cx="12" cy="12" r="1.8" />
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          transform={`rotate(${a} 12 12)`}
          d="M12 9.8C10.7 7.6 10.9 5 12 3.2c1.1 1.8 1.3 4.4 0 6.6Z"
        />
      ))}
    </>
  ),
  pod: (
    <>
      <path d="M5 19C9 15 15 9 19 5c.8 2-.6 4.4-3 7s-6 6-9 7.4c-1 .3-2 .2-2-.4Z" />
      <path d="M9 15l5-5" />
    </>
  ),
  stick: (
    <g transform="rotate(-45 12 12)">
      <rect x="3" y="9" width="18" height="6" rx="3" />
      <ellipse cx="18" cy="12" rx="1.5" ry="2.2" />
    </g>
  ),
  spice: (
    <path d="M12 3l2 6.2 6.5-.6-5 4.2 2.4 6.2L12 15.6 6.1 19l2.4-6.2-5-4.2 6.5.6L12 3Z" />
  ),
  citrus: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="5.4" />
      <path d="M12 6.6v10.8M6.6 12h10.8M8.2 8.2l7.6 7.6M15.8 8.2l-7.6 7.6" />
    </>
  ),
  fruit: (
    <>
      <path d="M12 8c-2-1.6-6-1-6 4 0 4 2.5 8 4.5 8 .8 0 1-.4 1.5-.4s.7.4 1.5.4c2 0 4.5-4 4.5-8 0-5-4-5.6-6-4Z" />
      <path d="M12 8c0-2 .8-3.4 2.2-4.2" />
    </>
  ),
  nut: (
    <>
      <ellipse cx="12" cy="12" rx="5" ry="8.5" transform="rotate(35 12 12)" />
      <path d="M8.5 8.5l7 7" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14" />
      <path d="M5 19L14 10" />
    </>
  ),
  drop: (
    <path d="M12 3c3.5 4.2 6 7.2 6 10.5A6 6 0 0 1 6 13.5C6 10.2 8.5 7.2 12 3Z" />
  ),
  leather: (
    <>
      <rect x="4" y="6" width="16" height="12" rx="2.5" />
      <rect x="7" y="9" width="10" height="6" rx="1" strokeDasharray="2 2" />
    </>
  ),
  smoke: (
    <path d="M8 20c-2-3 2-4 0-7s2-4 0-7M13 20c-2-3 2-4 0-7s2-4 0-7M18 20c-2-3 2-4 0-7" />
  ),
  wood: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  amber: (
    <>
      <path d="M7 4h10l4 6-9 10L3 10l4-6Z" />
      <path d="M3 10h18M9 4l-2 6 5 10 5-10-2-6" />
    </>
  ),
  sweet: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="M12 12l8-4.5M12 12L4 7.5M12 12v9" />
    </>
  ),
  musk: (
    <path d="M7 18a4 4 0 0 1-.6-7.9A5.5 5.5 0 0 1 17 9a4.5 4.5 0 0 1 .5 9H7Z" />
  ),
};

function NoteIcon({ icon, className }: { icon: IconKey; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICON_PATHS[icon]}
    </svg>
  );
}

/** Vignette ronde : photo si disponible, sinon icône or, sinon initiales. */
function NoteThumb({ name }: { name: string }) {
  const visual = getNoteVisual(name);
  const [failed, setFailed] = useState(false);

  return (
    <span className="relative flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C5A059]/55 bg-gradient-to-br from-[#2A2216] via-[#14110B] to-[#0A0A0A] text-[#D9BD7F] shadow-[inset_0_0_14px_rgba(197,160,89,0.18)]">
      {visual.image && !failed ? (
        <img
          src={visual.image}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : visual.icon ? (
        <NoteIcon icon={visual.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
      ) : (
        <span className="font-serif text-base font-semibold tracking-wide">
          {visual.initials}
        </span>
      )}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Notes                                                               */
/* ------------------------------------------------------------------ */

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

/** Pyramide olfactive en cartes visuelles noir & or pour l'aperçu rapide. */
export function NotesPyramid({ notes }: { notes: PerfumeNotes }) {
  const rows = getRows(notes);
  if (rows.length === 0) return null;

  return (
    <div className="rounded-xl border border-[#C5A059]/35 bg-[#0F0F0F] p-4 sm:p-5">
      <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D9BD7F]">
        Pyramide Olfactive
      </p>
      <div className="space-y-5">
        {rows.map((r) => (
          <section key={r.key} aria-label={r.long}>
            <div className="mb-2.5 flex items-center gap-3">
              <h4 className="whitespace-nowrap font-serif text-base font-semibold text-[#F8F8F8]">
                {r.long}
              </h4>
              <span className="h-px flex-1 bg-gradient-to-r from-[#C5A059]/50 to-transparent" />
            </div>
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {r.items.map((item) => (
                <li
                  key={item}
                  className="flex flex-col items-center gap-2 rounded-xl border border-[#C5A059]/25 bg-white/[0.03] px-1.5 py-3 text-center"
                >
                  <NoteThumb name={item} />
                  <span className="line-clamp-2 break-words text-[11px] font-medium leading-tight text-[#E8E2D5]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Badge « Inspiré de »                                                */
/* ------------------------------------------------------------------ */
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
